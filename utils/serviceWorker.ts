export function registerServiceWorker(): void {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => {
          console.log('ServiceWorker 注册成功: ', registration.scope);

          // 检查更新
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  console.log('新版本可用，请刷新页面');
                  // 可以在这里触发更新提示
                }
              });
            }
          });
        })
        .catch((error) => {
          console.log('ServiceWorker 注册失败: ', error);
        });
    });

    // 监听 Service Worker 控制变化
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      console.log('Service Worker controller changed');
    });
  }
}

export function unregisterServiceWorker(): void {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then((registration) => {
      registration.unregister().then((success) => {
        if (success) {
          console.log('ServiceWorker 注销成功');
        } else {
          console.log('ServiceWorker 注销失败');
        }
      });
    });
  }
}
