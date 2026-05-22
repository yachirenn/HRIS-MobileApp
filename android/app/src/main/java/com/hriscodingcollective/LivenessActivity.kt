package com.hriscodingcollective

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.camera.core.*
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.face.FaceDetection
import com.google.mlkit.vision.face.FaceDetectorOptions
import java.io.File
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors

class LivenessActivity : AppCompatActivity() {

    private lateinit var previewView: PreviewView
    private lateinit var tvInstruction: TextView
    private lateinit var cameraExecutor: ExecutorService
    private var imageCapture: ImageCapture? = null

    private var missionPhase = 0 
    private var isProcessing = false
    private var holdStartTime: Long = 0L 

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_liveness)

        previewView = findViewById(R.id.previewView)
        tvInstruction = findViewById(R.id.tvInstruction)
        cameraExecutor = Executors.newSingleThreadExecutor()

        if (ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
            startCamera()
        } else {
            ActivityCompat.requestPermissions(this, arrayOf(Manifest.permission.CAMERA), 10)
        }
    }

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == 10) {
            if (grantResults.isNotEmpty() && grantResults[0] == PackageManager.PERMISSION_GRANTED) {
                startCamera()
            } else {
                tvInstruction.text = "Izin Kamera Ditolak!"
            }
        }
    }

    private fun startCamera() {
        val cameraProviderFuture = ProcessCameraProvider.getInstance(this)

        cameraProviderFuture.addListener({
            val cameraProvider = cameraProviderFuture.get()

            val preview = Preview.Builder().build().also {
                it.setSurfaceProvider(previewView.surfaceProvider)
            }

            imageCapture = ImageCapture.Builder().build()

            val imageAnalyzer = ImageAnalysis.Builder()
                .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                .build()
                .also {
                    it.setAnalyzer(cameraExecutor, FaceAnalyzer { phase, text ->
                        runOnUiThread {
                            missionPhase = phase
                            tvInstruction.text = text
                        }
                    })
                }

            val cameraSelector = CameraSelector.DEFAULT_FRONT_CAMERA

            try {
                cameraProvider.unbindAll()
                cameraProvider.bindToLifecycle(this, cameraSelector, preview, imageCapture, imageAnalyzer)
                runOnUiThread { tvInstruction.text = "Posisikan Wajah Anda di Tengah" }
            } catch (e: Exception) {
                e.printStackTrace()
                runOnUiThread { tvInstruction.text = "Gagal Membuka Kamera" }
            }

        }, ContextCompat.getMainExecutor(this))
    }

    private fun takePhoto() {
        val imageCapture = imageCapture ?: return
        val photoFile = File(externalCacheDir, "absen_${System.currentTimeMillis()}.jpg")
        val outputOptions = ImageCapture.OutputFileOptions.Builder(photoFile).build()

        imageCapture.takePicture(
            outputOptions, ContextCompat.getMainExecutor(this),
            object : ImageCapture.OnImageSavedCallback {
                override fun onImageSaved(output: ImageCapture.OutputFileResults) {
                    val savedUri = Uri.fromFile(photoFile)
                    val resultIntent = Intent()
                    resultIntent.putExtra("photoPath", savedUri.toString())
                    setResult(RESULT_OK, resultIntent)
                    finish()
                }

                override fun onError(exc: ImageCaptureException) {
                    setResult(RESULT_CANCELED)
                    finish()
                }
            })
    }

    override fun onDestroy() {
        super.onDestroy()
        cameraExecutor.shutdown()
    }

    private inner class FaceAnalyzer(private val onMissionUpdate: (Int, String) -> Unit) : ImageAnalysis.Analyzer {
        val options = FaceDetectorOptions.Builder()
            .setPerformanceMode(FaceDetectorOptions.PERFORMANCE_MODE_FAST)
            .setClassificationMode(FaceDetectorOptions.CLASSIFICATION_MODE_ALL)
            .build()
        val detector = FaceDetection.getClient(options)

        @androidx.annotation.OptIn(androidx.camera.core.ExperimentalGetImage::class)
        override fun analyze(imageProxy: ImageProxy) {
            val mediaImage = imageProxy.image
            if (mediaImage != null && !isProcessing) {
                val image = InputImage.fromMediaImage(mediaImage, imageProxy.imageInfo.rotationDegrees)
                
                // Ambil ukuran dimensi frame kamera saat ini
                val frameWidth = imageProxy.width
                val frameHeight = imageProxy.height

                detector.process(image)
                    .addOnSuccessListener { faces ->
                        if (faces.isNotEmpty()) {
                            val face = faces[0]
                            
                            val leftEye = face.leftEyeOpenProbability ?: 1.0f
                            val rightEye = face.rightEyeOpenProbability ?: 1.0f
                            val headAngleY = face.headEulerAngleY
                            
                            // Ambil posisi kotak pembatas wajah
                            val bounds = face.boundingBox
                            
                            // Hitung titik tengah wajah dari hasil deteksi
                            val faceCenterX = bounds.centerX()
                            val faceCenterY = bounds.centerY()

                            // Hitung titik tengah frame kamera asli
                            val frameCenterX = frameWidth / 2
                            val frameCenterY = frameHeight / 2

                            // Jarak toleransi pergeseran wajah dari pusat layar (dalam pixel)
                            val maxAllowedOffset = 120 

                            when (missionPhase) {
                                // TAHAP 0: WAJIB PENUHI SYARAT FULL FACE DI TENGAH
                                0 -> {
                                    // 1. Cek apakah wajah berada di area tengah kamera
                                    val isCenteredX = Math.abs(faceCenterX - frameCenterX) < maxAllowedOffset
                                    val isCenteredY = Math.abs(faceCenterY - frameCenterY) < maxAllowedOffset

                                    // 2. Cek apakah wajah terpotong batas pinggir layar kamera asli
                                    val isNotCropped = bounds.left > 10 && 
                                                       bounds.top > 10 && 
                                                       bounds.right < (frameWidth - 10) && 
                                                       bounds.bottom < (frameHeight - 10)

                                    // 3. Cek ukuran minimal wajah (220 pixel agar wajah cukup dekat)
                                    val isSizeValid = bounds.width() > 220

                                    if (isCenteredX && isCenteredY && isNotCropped && isSizeValid) {
                                        onMissionUpdate(1, "Silakan berkedip")
                                    } else {
                                        // Beri instruksi yang jelas ke user mengapa sistem menolak
                                        if (!isSizeValid) {
                                            onMissionUpdate(0, "Dekatkan wajah Anda ke kamera")
                                        } else if (!isNotCropped || !isCenteredX || !isCenteredY) {
                                            onMissionUpdate(0, "Posisikan seluruh wajah di tengah bingkai")
                                        }
                                    }
                                }
                                1 -> {
                                    if (leftEye < 0.2f && rightEye < 0.2f) {
                                        onMissionUpdate(2, "Bagus! Toleh ke kanan")
                                    }
                                }
                                2 -> {
                                    if (headAngleY > 35) {
                                        onMissionUpdate(3, "Bagus! Toleh ke kiri")
                                    }
                                }
                                3 -> {
                                    if (headAngleY < -35) {
                                        onMissionUpdate(4, "Sekarang hadap depan lurus")
                                    }
                                }
                                4 -> {
                                    if (headAngleY > -10 && headAngleY < 10) {
                                        if (holdStartTime == 0L) {
                                            holdStartTime = System.currentTimeMillis()
                                        }

                                        val elapsedTime = System.currentTimeMillis() - holdStartTime
                                        val secondsLeft = 3L - (elapsedTime / 1000L)

                                        if (elapsedTime >= 3000L) { 
                                            onMissionUpdate(5, "Selesai! Menyimpan...")
                                            if (!isProcessing) {
                                                isProcessing = true
                                                takePhoto()
                                            }
                                        } else {
                                            onMissionUpdate(4, "Tahan posisi... $secondsLeft")
                                        }
                                        
                                    } else {
                                        holdStartTime = 0L 
                                        onMissionUpdate(4, "Tolong hadap lurus ke depan")
                                    }
                                }
                            }
                        } else {
                            // Jika saat proses verifikasi wajah tiba-tiba hilang total dari frame
                            if (missionPhase > 0 && missionPhase < 5) {
                                holdStartTime = 0L
                                onMissionUpdate(0, "Wajah hilang, posisikan ulang wajah Anda")
                            }
                        }
                    }
                    .addOnCompleteListener {
                        imageProxy.close()
                    }
            } else {
                imageProxy.close()
            }
        }
    }
}