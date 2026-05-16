package com.satuintegritas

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
    
    // VARIABEL YANG SEMPAT HILANG: Didaftarkan sebagai Long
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
                
                detector.process(image)
                    .addOnSuccessListener { faces ->
                        if (faces.isNotEmpty()) {
                            val face = faces[0]
                            
                            val leftEye = face.leftEyeOpenProbability ?: 1.0f
                            val rightEye = face.rightEyeOpenProbability ?: 1.0f
                            val headAngleY = face.headEulerAngleY

                            when (missionPhase) {
                                0 -> {
                                    if (face.boundingBox.width() > 200) {
                                        onMissionUpdate(1, "Silakan berkedip")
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
                                        
                                        // PENGGUNAAN WAKTU YANG AMAN DI KOTLIN
                                        if (holdStartTime == 0L) {
                                            holdStartTime = System.currentTimeMillis()
                                        }

                                        val elapsedTime = System.currentTimeMillis() - holdStartTime
                                        // Gunakan huruf L untuk kalkulasi aman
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
                                        holdStartTime = 0L // Reset ke nilai Long
                                        onMissionUpdate(4, "Tolong hadap lurus ke depan")
                                    }
                                }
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