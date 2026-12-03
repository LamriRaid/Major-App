(() => {
  const calls = window.__calls = [];
  const rec = (p, m, a) => calls.push({ p, m, a: JSON.parse(JSON.stringify(a || {})) });
  const LS = { get: k => localStorage.getItem(k), set: (k, v) => localStorage.setItem(k, v), del: k => localStorage.removeItem(k) };
  const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFklEQVR4nGP4z8DAwMDAxMDAwMDAAAANHQEDasKb6QAAAABJRU5ErkJggg==';
  let perm = 'prompt'; const listeners = {};
  window.__back = () => (listeners.backButton || []).forEach(f => f({ canGoBack: false }));
  const mk = (name, impl) => new Proxy(impl, { get: (t, m) => (m === 'addListener' ? (ev, cb) => { (listeners[ev] = listeners[ev] || []).push(cb); rec(name, 'addListener', { ev }); return Promise.resolve({ remove() {} }); }
    : (...args) => { rec(name, m, args[0]); return Promise.resolve(t[m] ? t[m](args[0]) : {}); }) });
  window.Capacitor = {
    isNativePlatform: () => true,
    Plugins: {
      Preferences: mk('Preferences', { get: o => ({ value: LS.get('mockprefs:' + o.key) }), set: o => { LS.set('mockprefs:' + o.key, o.value); }, remove: o => { LS.del('mockprefs:' + o.key); } }),
      Filesystem: mk('Filesystem', {
        writeFile: o => { LS.set('mockfs:' + o.directory + ':' + o.path, o.data); return { uri: 'file:///mock/' + o.directory + '/' + o.path }; },
        readFile: o => { const d = LS.get('mockfs:' + o.directory + ':' + o.path); if (d == null) throw new Error('not found'); return { data: d }; },
        deleteFile: o => { LS.del('mockfs:' + o.directory + ':' + o.path); }
      }),
      Share: mk('Share', {}),
      Camera: mk('Camera', { chooseFromGallery: () => ({ results: [{ type: 0, webPath: png }] }) }),
      LocalNotifications: mk('LocalNotifications', {
        checkPermissions: () => ({ display: perm }), requestPermissions: () => { perm = 'granted'; return { display: perm }; },
        getPending: () => ({ notifications: JSON.parse(LS.get('mockln') || '[]').map(n => ({ id: n.id })) }),
        schedule: o => { LS.set('mockln', JSON.stringify(o.notifications)); return { notifications: o.notifications.map(n => ({ id: n.id })) }; },
        cancel: o => { const ids = o.notifications.map(n => n.id); LS.set('mockln', JSON.stringify(JSON.parse(LS.get('mockln') || '[]').filter(n => ids.indexOf(n.id) < 0))); },
        checkExactNotificationSetting: () => ({ exact_alarm: 'denied' })
      }),
      ScreenOrientation: mk('ScreenOrientation', {}), SystemBars: mk('SystemBars', {}), SplashScreen: mk('SplashScreen', {}), App: mk('App', {})
    }
  };
})();
