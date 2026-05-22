package com.hriscodingcollective

import android.app.Activity
import android.content.Intent
import com.facebook.react.bridge.*

class LivenessModule(private val reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext), ActivityEventListener {

    private var livenessPromise: Promise? = null
    private var isScanning = false // Penahan agar tidak dobel klik

    init {
        reactContext.addActivityEventListener(this)
    }

    override fun getName(): String {
        return "LivenessScanner"
    }

    @ReactMethod
    fun startScan(promise: Promise) {
        // 1. Cek apakah sedang proses memuat kamera
        if (isScanning) {
            promise.reject("E_ALREADY_SCANNING", "Kamera sedang memuat...")
            return
        }

        val activity = reactApplicationContext.currentActivity
        if (activity == null) {
            promise.reject("E_ACTIVITY_DOES_NOT_EXIST", "Activity tidak ditemukan")
            return
        }

        livenessPromise = promise
        isScanning = true

        // 2. PENTING: Paksa buka layar di Main Thread (UI)
        UiThreadUtil.runOnUiThread {
            try {
                val intent = Intent(activity, LivenessActivity::class.java)
                activity.startActivityForResult(intent, 1001)
            } catch (e: Exception) {
                isScanning = false
                livenessPromise?.reject("E_FAILED_TO_START", e.message)
                livenessPromise = null
            }
        }
    }

    override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == 1001) {
            isScanning = false // Buka kunci penahan saat kamera ditutup
            if (livenessPromise != null) {
                if (resultCode == Activity.RESULT_OK) {
                    val photoPath = data?.getStringExtra("photoPath")
                    livenessPromise?.resolve(photoPath)
                } else if (resultCode == Activity.RESULT_CANCELED) {
                    livenessPromise?.reject("E_CANCELED", "Scan wajah dibatalkan")
                }
                livenessPromise = null
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        // Biarkan kosong
    }
}