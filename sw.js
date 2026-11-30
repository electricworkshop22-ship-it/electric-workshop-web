// Data always comes from the network; app files are cached for offline startup.
const CACHE = 'electric-workshop-c1c09866976e-mx374eaf';
const PRECACHE_URLS = ["./assets/AttendancePage-DW6h2250.js","./assets/BarChart-vxhm-Q3A.js","./assets/CartesianChart-BVTpoKCR.js","./assets/CommissionPage-BdqPWh4D.js","./assets/ComposedChart-D2k2RTHx.js","./assets/EmployeesPage-T3mM1QFS.js","./assets/ExpensesPage-DnaiBDKL.js","./assets/HandoverPage-pg1LAPTX.js","./assets/HandoversPage-CvpJFszU.js","./assets/InventoryPage-BK6V3S2E.js","./assets/LeavePage-Dgo1yoBg.js","./assets/LedgerPage-Bwngvn3e.js","./assets/MyHrPage-C6CPg27c.js","./assets/NewOrderPage-BpmFmkpo.js","./assets/OutsideParts-BfGwD_eq.js","./assets/PaymentsPage-U4f_qoC1.js","./assets/PayrollPage-Y8EyLRMt.js","./assets/PurchasingPage-DfmpUlaT.js","./assets/SalesOrdersPage-DxvW-wYA.js","./assets/SchedulePage-BgOgid1E.js","./assets/TechnicianPicker-yOR-D5iJ.js","./assets/calendar-plus-NaYJZeWF.js","./assets/clock-BlmfLHo7.js","./assets/helpers-0Q0pRoC2.js","./assets/index-BN9Et2Rv.css","./assets/index-DJ-eS8oe.js","./assets/index-eqWKR1Ul.js","./assets/map-pin-DYOgSZ8f.js","./assets/package-plus-Dmh4wJRb.js","./assets/react-CBuSqjb1.js","./assets/shared-CKUPYLR4.js","./assets/shared-Dr_T13Fv.js","./assets/supabase-CelhU-Wa.js","./assets/truck-DqeJVjOw.js","./assets/user-plus-C4_Dli0H.js","./assets/warehouse-CNY4bRs8.js","./icons/icon-192.png","./icons/icon-32.png","./icons/icon-512.png","./icons/logo.jpg","./index.html","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE_URLS)));
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') void self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api') || url.pathname.startsWith('/icons')) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      if (request.mode === 'navigate') {
        try {
          const response = await fetch(request);
          if (response.ok) await cache.put('./index.html', response.clone());
          return response;
        } catch {
          return (await cache.match('./index.html')) ?? Response.error();
        }
      }
      const cached = await cache.match(request, { ignoreSearch: true });
      const network = fetch(request)
        .then(async (res) => {
          if (res.ok) await cache.put(request, res.clone());
          return res;
        })
        .catch(() => null);
      return cached ?? (await network) ?? Response.error();
    })(),
  );
});
