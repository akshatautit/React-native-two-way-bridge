package com.newreactmode;

import android.util.Log;
import androidx.annotation.NonNull;

import com.facebook.react.bridge.Callback;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.modules.core.DeviceEventManagerModule;

public class CalendarModule extends ReactContextBaseJavaModule {

    private static final String TAG = "CalendarModule";

    CalendarModule(ReactApplicationContext context) {
        super(context);
    }

    @NonNull
    @Override
    public String getName() {
        return "CalendarModule";
    }

    // ✅ 2nd way — Java sends event to JS
    private void sendEvent(String eventName, String message) {
        WritableMap params = Arguments.createMap();
        params.putString("message", message);
        getReactApplicationContext()
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                .emit(eventName, params);
        Log.d(TAG, "Event sent to JS: " + message); // ✅ logcat
    }

    // ✅ Simple
    @ReactMethod
    public void createCalendarEvent(String name, String location) {
        Log.d(TAG, "Simple Event: " + name + " at " + location);
        sendEvent("SimpleEvent", "Simple: " + name + " created!"); // ✅ sends to JS
    }

    // ✅ Callback
    @ReactMethod
    public void createCalendarEventCallback(String name, String location,
                                            Callback successCallback, Callback errorCallback) {
        try {
            Log.d(TAG, "Callback Event: " + name + " at " + location);
            sendEvent("CallbackEvent", "Callback: " + name + " created!"); // ✅ sends to JS
            successCallback.invoke("Callback Success: " + name + " created!");
        } catch (Exception e) {
            Log.e(TAG, "Callback Error: " + e.getMessage());
            errorCallback.invoke(e.getMessage());
        }
    }

    // ✅ Promise
    @ReactMethod
    public void createCalendarEventPromise(String name, String location, Promise promise) {
        try {
            Log.d(TAG, "Promise Event: " + name + " at " + location);
            sendEvent("PromiseEvent", "Promise: " + name + " created!"); // ✅ sends to JS
            promise.resolve("Promise Success: " + name + " created!");
        } catch (Exception e) {
            Log.e(TAG, "Promise Error: " + e.getMessage());
            promise.reject("ERROR", e.getMessage());
        }
    }
}