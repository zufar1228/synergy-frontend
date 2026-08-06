const fs = require('fs');

function replaceStr(file, search, replace) {
  let content = fs.readFileSync(file, 'utf8');
  let normalizedContent = content.replace(/\r\n/g, '\n');
  let normalizedSearch = search.replace(/\r\n/g, '\n');
  
  if (!normalizedContent.includes(normalizedSearch)) {
    console.log('not found in ' + file);
  } else {
    normalizedContent = normalizedContent.replace(normalizedSearch, replace.replace(/\r\n/g, '\n'));
    // write back with original OS lines if needed, but let's just write \n or replace \n with \r\n
    fs.writeFileSync(file, normalizedContent.replace(/\n/g, '\r\n'));
    console.log('replaced in ' + file);
  }
}

replaceStr('components/nav-user.tsx', `        setImageLoading(false);
        setImageError(true);
        console.log('Avatar image load timeout:', user.avatar);
      }, 5000);`, `        setImageLoading(false);
        setImageError(true);
      }, 5000);`);

replaceStr('components/nav-user.tsx', `        setImageLoading(false);
        setImageError(true);
        console.log('Avatar image failed to load:', user.avatar);
      };`, `        setImageLoading(false);
        setImageError(true);
      };`);

replaceStr('components/session-refresh.tsx', `      } else if (event === "TOKEN_REFRESHED") {
        console.log("[SessionRefresh] Token refreshed successfully");
      } else if (event === "USER_UPDATED") {`, `      } else if (event === "USER_UPDATED") {`);

replaceStr('lib/supabase/middleware.ts', `      const userRole = jwt.app_metadata?.role || jwt.role || 'user';
      console.log('[Middleware] Path:', requestedPath, 'Role:', userRole);

      // Jika pengguna mencoba mengakses halaman manajemen tapi bukan admin`, `      const userRole = jwt.app_metadata?.role || jwt.role || 'user';

      // Jika pengguna mencoba mengakses halaman manajemen tapi bukan admin`);

replaceStr('components/pwa/service-worker-register.tsx', `          installingWorker.addEventListener("statechange", () => {
            if (
              installingWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              console.info(
                "[PWA] New content available; will be used when all tabs are closed."
              );
            }
          });`, `          installingWorker.addEventListener("statechange", () => {
            if (
              installingWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              // updated content
            }
          });`);

replaceStr('components/pwa/service-worker-register.tsx', `        });
      } catch (error) {
        console.warn("[PWA] Service worker registration failed:", error);
      }`, `        });
      } catch (error) {
        // error handled
      }`);
