import { WebPlugin } from "@capacitor/core";
export class InAppBrowserWeb extends WebPlugin {
    clearAllCookies() {
        console.log("clearAllCookies");
        return Promise.resolve();
    }
    clearCache() {
        console.log("clearCache");
        return Promise.resolve();
    }
    async open(options) {
        console.log("open", options);
        return options;
    }
    async clearCookies(options) {
        console.log("cleanCookies", options);
        return;
    }
    async getCookies(options) {
        // Web implementation to get cookies
        return options;
    }
    async openWebView(options) {
        console.log("openWebView", options);
        if (options.hidden) {
            console.log("Hidden webview mode enabled - web implementation not supported");
        }
        return options;
    }
    async executeScript({ code }) {
        console.log("code", code);
        return code;
    }
    async close() {
        console.log("close");
        return;
    }
    async setUrl(options) {
        console.log("setUrl", options.url);
        return;
    }
    async reload() {
        console.log("reload");
        return;
    }
    async postMessage(options) {
        console.log("postMessage", options);
        return options;
    }
    async updatePosition(options) {
        console.log("updatePosition", options);
        return;
    }
    async updateOpacity(options) {
        console.log("updateOpacity", options);
        return;
    }
    async setVisible(options) {
        console.log("setVisible", options);
        return;
    }
    async goBack() {
        console.log("goBack");
        return;
    }
}
//# sourceMappingURL=web.js.map