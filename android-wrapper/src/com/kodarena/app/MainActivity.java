package com.kodarena.app;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.Window;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

class KodarenaWebClient extends WebViewClient {
    private final MainActivity activity;

    KodarenaWebClient(MainActivity activity) {
        this.activity = activity;
    }

    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        Uri uri = request.getUrl();
        String host = uri.getHost();
        if (host != null && host.contains("kodarena-wk2j.onrender.com")) {
            return false;
        }
        try {
            activity.startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (Exception ignored) {
        }
        return true;
    }

    @Override
    public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
        if (request != null && request.isForMainFrame()) {
            activity.handlePageError();
        }
    }

    @Override
    public void onPageFinished(WebView view, String url) {
        if (url != null && url.startsWith("http")) {
            activity.handlePageLoaded();
        }
    }
}

public class MainActivity extends Activity {
    private static final String APP_URL = "https://kodarena-wk2j.onrender.com";
    private WebView webView;
    private boolean loadFailed = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        Window window = getWindow();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            window.setStatusBarColor(Color.parseColor("#0B1220"));
            window.setNavigationBarColor(Color.parseColor("#0B1220"));
        }

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#0B1220"));

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setBuiltInZoomControls(false);
        settings.setSupportZoom(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new KodarenaWebClient(this));

        setContentView(webView);
        webView.loadUrl(APP_URL);
    }

    void handlePageLoaded() {
        loadFailed = false;
    }

    void handlePageError() {
        if (!loadFailed) {
            loadFailed = true;
            showOfflinePage();
        }
    }

    private void showOfflinePage() {
        String html = "<!doctype html><html lang='tr'><head><meta name='viewport' content='width=device-width,initial-scale=1'>"
                + "<style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;"
                + "background:#0B1220;color:#e2e8f0;font-family:sans-serif;padding:24px;text-align:center}"
                + ".card{background:#131C2E;border:1px solid #1e293b;border-radius:20px;padding:28px;max-width:360px}"
                + "h1{font-size:20px;margin:0 0 8px;color:#fff}p{font-size:14px;color:#94a3b8;line-height:1.5}"
                + "button{margin-top:16px;background:#10b981;color:#020617;border:0;border-radius:12px;"
                + "padding:12px 20px;font-weight:700;font-size:14px;cursor:pointer}</style></head>"
                + "<body><div class='card'><h1>KODARENA Bağlantı Bekliyor</h1>"
                + "<p>İnternet bağlantını kontrol et veya sunucunun uyanması için birkaç saniye bekleyip tekrar dene.</p>"
                + "<button onclick=\"location.href='" + APP_URL + "'\">Yeniden Dene</button></div></body></html>";
        webView.loadDataWithBaseURL(null, html, "text/html", "UTF-8", null);
    }

    @Override
    public boolean onKeyDown(int keyCode, KeyEvent event) {
        if (keyCode == KeyEvent.KEYCODE_BACK && webView != null && webView.canGoBack()) {
            webView.goBack();
            return true;
        }
        return super.onKeyDown(keyCode, event);
    }
}
