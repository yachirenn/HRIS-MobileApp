package com.hriscodingcollective.config

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.hriscodingcollective.BuildConfig

class AppConfigModule(private val reactContext: ReactApplicationContext)
    : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "AppConfig"
    }

    override fun getConstants(): MutableMap<String, Any> {
        return mutableMapOf(
            "flavor" to BuildConfig.FLAVOR,
            "appId" to BuildConfig.APPLICATION_ID,
            "env" to BuildConfig.APP_ENV,
            "apiUrl" to BuildConfig.API_URL
        )
    }

    @ReactMethod
    fun getApiUrl(promise: Promise) {
        try {
            promise.resolve(BuildConfig.API_URL)
        } catch (e: Exception) {
            promise.reject("ERR_API_URL", e)
        }
    }

    @ReactMethod
    fun getEnv(promise: Promise) {
        try {
            promise.resolve(BuildConfig.APP_ENV)
        } catch (e: Exception) {
            promise.reject("ERR_ENV", e)
        }
    }
}