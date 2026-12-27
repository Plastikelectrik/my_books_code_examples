# Code examples — NGINX for Dummies

The code of the book *NGINX for Dummies*, by Oscar Gomez, organized by chapter.
Each file is named after its number in the book: Listing 4.8 → `ch04_…/listing_04_08_….conf`.
Files that start with `extra_` or `recipe_` have no number in the book.
Single-line commands without a number are only in the book.

## How to use

- Many `.conf` files are fragments. Put each one in the context that the book explains
  (`http`, `server` or `location`), and replace example domains, IP addresses and paths.
- Test before you apply a change: `sudo nginx -t && sudo systemctl reload nginx`.
- `http2 on;` needs NGINX 1.25.1 or later.
- The `.sh` files are commands to read and run one by one, not installers.
  Some of them delete packages, caches or sites.
- Chapter 15 uses ingress-nginx, which the Kubernetes project retired in March 2026. It still
  works, but it has no more security patches. For new clusters, choose a maintained Ingress
  controller or the Gateway API.
- Change every example password, such as `changeme`, before you use a file.

## License

The code is released under the MIT License (see the LICENSE file in the root of this repository). Third-party libraries, tools and models keep their own licenses. The text of the book has its own license.

Independent publication, not affiliated with F5, Inc. or the NGINX project.

## List of examples

| Folder | File | Title |
|---|---|---|
| `ch02_Installing_NGINX` | `listing_02_01_connecting-to-a-fresh-cloud-server-over-ssh.sh` | Listing 2.1: Connecting to a fresh cloud server over SSH |
| `ch02_Installing_NGINX` | `listing_02_02_installing-nginx-on-ubuntu-debian.sh` | Listing 2.2: Installing NGINX on Ubuntu/Debian |
| `ch02_Installing_NGINX` | `extra_01_installing-on-ubuntu-and-debian.sh` | Installing on Ubuntu and Debian |
| `ch02_Installing_NGINX` | `listing_02_03_installing-nginx-on-rhel-family-distributions.sh` | Listing 2.3: Installing NGINX on RHEL-family distributions |
| `ch02_Installing_NGINX` | `listing_02_04_adding-nginxs-official-package-repository.sh` | Listing 2.4: Adding NGINX’s official package repository on Ubuntu |
| `ch02_Installing_NGINX` | `listing_02_05_installing-nginx-on-macos-with-homebrew.sh` | Listing 2.5: Installing NGINX on macOS with Homebrew |
| `ch02_Installing_NGINX` | `listing_02_06_running-nginx-in-a-docker-container.sh` | Listing 2.6: Running NGINX in a Docker container |
| `ch02_Installing_NGINX` | `listing_02_07_the-essential-nginx-service-commands.sh` | Listing 2.7: The essential NGINX service commands |
| `ch02_Installing_NGINX` | `listing_02_08_checking-which-repository-your-nginx-package.sh` | Listing 2.8: Checking which repository your NGINX package comes from (Ubuntu/Debian) |
| `ch02_Installing_NGINX` | `listing_02_09_completely-removing-nginx-and-its-configuration.sh` | Listing 2.9: Completely removing NGINX and its configuration |
| `ch02_Installing_NGINX` | `listing_02_10_starting-a-second-independent-nginx-instance.sh` | Listing 2.10: Starting a second, independent NGINX instance |
| `ch02_Installing_NGINX` | `listing_02_11_checking-for-and-applying-nginx-updates.sh` | Listing 2.11: Checking for and applying NGINX updates on Ubuntu/Debian |
| `ch04_Core_Configuration_Concepts` | `listing_04_01_opening-the-main-nginx-configuration-file.sh` | Listing 4.1: Opening the main NGINX configuration file |
| `ch04_Core_Configuration_Concepts` | `listing_04_02_a-typical-default-nginx-conf.conf` | Listing 4.2: A typical default nginx.conf |
| `ch04_Core_Configuration_Concepts` | `listing_04_03_the-nginx-context-hierarchy.conf` | Listing 4.3: The NGINX context hierarchy |
| `ch04_Core_Configuration_Concepts` | `listing_04_04_directive-inheritance-and-overriding.conf` | Listing 4.4: Directive inheritance and overriding |
| `ch04_Core_Configuration_Concepts` | `extra_01_comments.conf` | Comments |
| `ch04_Core_Configuration_Concepts` | `listing_04_05_a-minimal-server-block.conf` | Listing 4.5: A minimal server block |
| `ch04_Core_Configuration_Concepts` | `listing_04_06_the-sites-available-sites-enabled-workflow.sh` | Listing 4.6: The sites-available / sites-enabled workflow |
| `ch04_Core_Configuration_Concepts` | `listing_04_07_disabling-the-default-placeholder-site.sh` | Listing 4.7: Disabling the default placeholder site |
| `ch04_Core_Configuration_Concepts` | `listing_04_08_a-complete-realistic-site-configuration.conf` | Listing 4.8: A complete, realistic site configuration |
| `ch04_Core_Configuration_Concepts` | `listing_04_09_using-map-to-classify-requests-then.conf` | Listing 4.9: Using map to classify requests, then acting on the result |
| `ch04_Core_Configuration_Concepts` | `listing_04_10_capturing-a-subdomain-name-with-a-regex-server.conf` | Listing 4.10: Capturing a subdomain name with a regex server_name |
| `ch04_Core_Configuration_Concepts` | `listing_04_11_listening-on-both-ipv4-and-ipv6.conf` | Listing 4.11: Listening on both IPv4 and IPv6 |
| `ch04_Core_Configuration_Concepts` | `listing_04_12_a-catch-all-block-that-drops.conf` | Listing 4.12: A catch-all block that drops unrecognized requests |
| `ch05_Serving_Static_Websites` | `listing_05_01_setting-root-at-the-server-level.conf` | Listing 5.1: Setting root at the server level |
| `ch05_Serving_Static_Websites` | `listing_05_02_using-alias-to-map-a-url-prefix-to-a-different.conf` | Listing 5.2: Using alias to map a URL prefix to a different disk path |
| `ch05_Serving_Static_Websites` | `listing_05_03_a-standard-try-files-pattern.conf` | Listing 5.3: A standard try_files pattern |
| `ch05_Serving_Static_Websites` | `listing_05_04_the-spa-fallback-pattern.conf` | Listing 5.4: The SPA fallback pattern |
| `ch05_Serving_Static_Websites` | `listing_05_05_adding-long-lived-cache-headers-to-static-assets.conf` | Listing 5.5: Adding long-lived cache headers to static assets |
| `ch05_Serving_Static_Websites` | `listing_05_06_enabling-gzip-compression.conf` | Listing 5.6: Enabling gzip compression |
| `ch05_Serving_Static_Websites` | `listing_05_07_custom-error-pages.conf` | Listing 5.7: Custom error pages |
| `ch05_Serving_Static_Websites` | `listing_05_08_enabling-a-directory-listing.conf` | Listing 5.8: Enabling a directory listing |
| `ch05_Serving_Static_Websites` | `listing_05_09_a-complete-static-site-spa-configuration.conf` | Listing 5.9: A complete static site / SPA configuration |
| `ch05_Serving_Static_Websites` | `listing_05_10_including-the-mime-types-mapping.conf` | Listing 5.10: Including the MIME types mapping |
| `ch05_Serving_Static_Websites` | `extra_01_how-nginx-determines-content-type.conf` | How NGINX Determines Content Type |
| `ch05_Serving_Static_Websites` | `listing_05_11_a-named-location-as-a-try-files-fallback.conf` | Listing 5.11: A named location as a try_files fallback |
| `ch05_Serving_Static_Websites` | `listing_05_12_allowing-fast-initial-transfer-then-throttling.conf` | Listing 5.12: Allowing fast initial transfer, then throttling |
| `ch06_Locations_and_Rewrites` | `extra_01_prefix-matching.conf` | Prefix Matching |
| `ch06_Locations_and_Rewrites` | `extra_02_exact-matching.conf` | Exact Matching |
| `ch06_Locations_and_Rewrites` | `extra_03_regular-expression-matching.conf` | Regular Expression Matching |
| `ch06_Locations_and_Rewrites` | `listing_06_01_using-to-guarantee-a-prefix-match-wins.conf` | Listing 6.1: Using ^~ to guarantee a prefix match wins |
| `ch06_Locations_and_Rewrites` | `listing_06_02_five-overlapping-location-blocks.conf` | Listing 6.2: Five overlapping location blocks |
| `ch06_Locations_and_Rewrites` | `listing_06_03_a-permanent-redirect-using-rewrite.conf` | Listing 6.3: A permanent redirect using rewrite |
| `ch06_Locations_and_Rewrites` | `listing_06_04_using-return-for-simple-redirects.conf` | Listing 6.4: Using return for simple redirects, including the common HTTP-to-HTTPS pattern |
| `ch06_Locations_and_Rewrites` | `listing_06_05_capturing-and-reusing-url-segments.conf` | Listing 6.5: Capturing and reusing URL segments |
| `ch06_Locations_and_Rewrites` | `listing_06_06_restricting-a-location-to-internal-use-only.conf` | Listing 6.6: Restricting a location to internal use only |
| `ch06_Locations_and_Rewrites` | `extra_04_working-with-query-strings.conf` | Working with Query Strings |
| `ch06_Locations_and_Rewrites` | `listing_06_07_branching-behavior-based-on-a-query-string.conf` | Listing 6.7: Branching behavior based on a query string parameter |
| `ch06_Locations_and_Rewrites` | `listing_06_08_correctly-preserving-query-strings.conf` | Listing 6.8: Correctly preserving query strings through a redirect |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_01_a-minimal-reverse-proxy-configuration.conf` | Listing 7.1: A minimal reverse proxy configuration |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_02_the-standard-reverse-proxy-header-set.conf` | Listing 7.2: The standard reverse proxy header set |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_03_static-frontend-with-a-proxied-api-backend.conf` | Listing 7.3: Static frontend with a proxied API backend |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_04_how-a-trailing-slash-on-proxy-pass.conf` | Listing 7.4: How a trailing slash on proxy_pass changes the forwarded path |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_05_customizing-proxy-timeouts.conf` | Listing 7.5: Customizing proxy timeouts |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_06_tuning-proxy-buffering.conf` | Listing 7.6: Tuning proxy buffering |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_07_a-reusable-snippet-file.conf` | Listing 7.7: A reusable snippet file |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_08_including-the-snippet-in-multiple-locations.conf` | Listing 7.8: Including the snippet in multiple locations |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_09_proxying-websocket-connections.conf` | Listing 7.9: Proxying WebSocket connections |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_10_replacing-backend-error-pages-with-your-own.conf` | Listing 7.10: Replacing backend error pages with your own |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_11_gradually-migrating-between-backend-technologies.conf` | Listing 7.11: Gradually migrating between backend technologies using path-based routing |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_12_proxying-grpc-traffic.conf` | Listing 7.12: Proxying gRPC traffic |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_13_a-typical-php-application-configuration.conf` | Listing 7.13: A typical PHP application configuration via FastCGI |
| `ch07_Reverse_Proxy_Fundamentals` | `listing_07_14_proxying-to-any-backend-over-a-unix-socket.conf` | Listing 7.14: Proxying to any backend over a Unix socket instead of TCP |
| `ch08_Load_Balancing` | `listing_08_01_a-basic-load-balanced-upstream-group.conf` | Listing 8.1: A basic load-balanced upstream group |
| `ch08_Load_Balancing` | `extra_01_least-connections.conf` | Least Connections |
| `ch08_Load_Balancing` | `extra_02_ip-hash-session-persistence.conf` | IP Hash: Session Persistence |
| `ch08_Load_Balancing` | `extra_03_weighted-load-balancing.conf` | Weighted Load Balancing |
| `ch08_Load_Balancing` | `listing_08_02_configuring-passive-health-check-sensitivity.conf` | Listing 8.2: Configuring passive health check sensitivity |
| `ch08_Load_Balancing` | `listing_08_03_defining-a-backup-server.conf` | Listing 8.3: Defining a backup server |
| `ch08_Load_Balancing` | `extra_04_graceful-maintenance-with-the-down-parameter.conf` | Graceful Maintenance with the down Parameter |
| `ch08_Load_Balancing` | `listing_08_04_enabling-keepalive-connections-to-upstream.conf` | Listing 8.4: Enabling keepalive connections to upstream servers |
| `ch08_Load_Balancing` | `listing_08_05_a-complete-load-balanced-fault-tolerant.conf` | Listing 8.5: A complete load-balanced, fault-tolerant configuration |
| `ch08_Load_Balancing` | `listing_08_06_hashing-on-the-request-uri-instead-of-client-ip.conf` | Listing 8.6: Hashing on the request URI instead of client IP |
| `ch08_Load_Balancing` | `listing_08_07_cookie-based-sticky-sessions-requires-the-sticky.conf` | Listing 8.7: Cookie-based sticky sessions (requires the sticky module or NGINX Plus) |
| `ch08_Load_Balancing` | `listing_08_08_caching-in-front-of-a-load-balanced-backend-pool.conf` | Listing 8.8: Caching in front of a load-balanced backend pool |
| `ch08_Load_Balancing` | `listing_08_09_load-balancing-raw-postgresql-database.conf` | Listing 8.9: Load balancing raw PostgreSQL database connections |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_01_installing-certbot-with-the-nginx-plugin.sh` | Listing 9.1: Installing Certbot with the NGINX plugin on Ubuntu/Debian |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_02_requesting-and-installing-a-certificate.sh` | Listing 9.2: Requesting and installing a certificate |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_03_the-configuration-certbot-generates.conf` | Listing 9.3: The configuration Certbot generates |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_04_testing-the-renewal-process-without-actually.sh` | Listing 9.4: Testing the renewal process without actually renewing |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_05_a-solid-manual-ssl-baseline.conf` | Listing 9.5: A solid manual SSL baseline |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_06_enabling-hsts.conf` | Listing 9.6: Enabling HSTS |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_07_redirecting-all-http-traffic-to-https.conf` | Listing 9.7: Redirecting all HTTP traffic to HTTPS |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_08_enabling-ocsp-stapling.conf` | Listing 9.8: Enabling OCSP stapling |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_09_requesting-a-wildcard-certificate.sh` | Listing 9.9: Requesting a wildcard certificate |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_10_requiring-a-valid-client-certificate-for-access.conf` | Listing 9.10: Requiring a valid client certificate for access |
| `ch09_SSL_TLS_and_HTTPS` | `listing_09_11_inspecting-a-live-certificates-expiry-date.sh` | Listing 9.11: Inspecting a live certificate’s expiry date, subject, and issuer directly |
| `ch10_Security_Hardening` | `listing_10_01_disabling-version-disclosure.conf` | Listing 10.1: Disabling version disclosure |
| `ch10_Security_Hardening` | `listing_10_02_essential-security-headers.conf` | Listing 10.2: Essential security headers |
| `ch10_Security_Hardening` | `listing_10_03_a-starting-point-content-security-policy.conf` | Listing 10.3: A starting-point Content Security Policy |
| `ch10_Security_Hardening` | `listing_10_04_rate-limiting-general-traffic-and-login-attempts.conf` | Listing 10.4: Rate limiting general traffic and login attempts separately |
| `ch10_Security_Hardening` | `listing_10_05_limiting-simultaneous-connections-per-ip.conf` | Listing 10.5: Limiting simultaneous connections per IP |
| `ch10_Security_Hardening` | `listing_10_06_restricting-an-admin-panel-to-specific-ips.conf` | Listing 10.6: Restricting an admin panel to specific IPs |
| `ch10_Security_Hardening` | `listing_10_07_creating-a-password-file-the-c-flag-creates.sh` | Listing 10.7: Creating a password file (the -c flag creates a new file; omit it when adding additional users) |
| `ch10_Security_Hardening` | `listing_10_08_protecting-a-location-with-basic-authentication.conf` | Listing 10.8: Protecting a location with Basic Authentication |
| `ch10_Security_Hardening` | `listing_10_09_blocking-access-to-sensitive-file-patterns.conf` | Listing 10.9: Blocking access to sensitive file patterns |
| `ch10_Security_Hardening` | `extra_01_limiting-request-size.conf` | Limiting Request Size |
| `ch10_Security_Hardening` | `listing_10_10_a-hardened-production-server-block.conf` | Listing 10.10: A hardened production server block |
| `ch10_Security_Hardening` | `listing_10_11_handling-cors-including-the-preflight-options.conf` | Listing 10.11: Handling CORS, including the preflight OPTIONS request |
| `ch10_Security_Hardening` | `listing_10_12_a-fail2ban-filter-matching-nginxs-rate-limit-log.conf` | Listing 10.12: A fail2ban filter matching NGINX’s rate-limit log entries |
| `ch10_Security_Hardening` | `listing_10_13_a-fail2ban-jail-10-rate-limit-violations-in-10.conf` | Listing 10.13: A fail2ban jail: 10 rate-limit violations in 10 minutes triggers a 1-hour ban |
| `ch11_Caching_for_Performance` | `listing_11_01_defining-and-enabling-a-basic-proxy-cache.conf` | Listing 11.1: Defining and enabling a basic proxy cache |
| `ch11_Caching_for_Performance` | `listing_11_02_setting-cache-durations-per-status-code.conf` | Listing 11.2: Setting cache durations per status code |
| `ch11_Caching_for_Performance` | `listing_11_03_exposing-cache-status-for-debugging.conf` | Listing 11.3: Exposing cache status for debugging |
| `ch11_Caching_for_Performance` | `listing_11_04_skipping-the-cache-entirely-when-a-session.conf` | Listing 11.4: Skipping the cache entirely when a session cookie is present |
| `ch11_Caching_for_Performance` | `listing_11_05_caching-only-the-truly-public-non-personalized.conf` | Listing 11.5: Caching only the truly public, non-personalized routes |
| `ch11_Caching_for_Performance` | `listing_11_06_preventing-thundering-herd-with-cache-locking.conf` | Listing 11.6: Preventing thundering herd with cache locking |
| `ch11_Caching_for_Performance` | `listing_11_07_serving-stale-cached-content-if-the-backend.conf` | Listing 11.7: Serving stale cached content if the backend fails |
| `ch11_Caching_for_Performance` | `listing_11_08_manually-clearing-the-entire-cache.sh` | Listing 11.8: Manually clearing the entire cache |
| `ch11_Caching_for_Performance` | `listing_11_09_a-complete-production-style-caching-setup.conf` | Listing 11.9: A complete, production-style caching setup |
| `ch11_Caching_for_Performance` | `listing_11_10_an-explicit-cache-key-including-query-string.conf` | Listing 11.10: An explicit cache key including query string arguments |
| `ch11_Caching_for_Performance` | `extra_01_caching-based-on-request-method.conf` | Caching Based on Request Method |
| `ch11_Caching_for_Performance` | `listing_11_11_microcaching-absorbing-traffic-spikes-on-dynamic.conf` | Listing 11.11: Microcaching: absorbing traffic spikes on dynamic content |
| `ch12_Performance_Tuning` | `listing_12_01_worker-process-and-connection-tuning.conf` | Listing 12.1: Worker process and connection tuning |
| `ch12_Performance_Tuning` | `listing_12_02_raising-the-file-descriptor-limit-for-the-nginx.sh` | Listing 12.2: Raising the file descriptor limit for the NGINX service |
| `ch12_Performance_Tuning` | `extra_01_raising-the-operating-systems-file-descriptor.sh` | Raising the Operating System’s File Descriptor Limit |
| `ch12_Performance_Tuning` | `listing_12_03_core-file-serving-efficiency-directives.conf` | Listing 12.3: Core file-serving efficiency directives |
| `ch12_Performance_Tuning` | `listing_12_04_client-facing-keepalive-tuning.conf` | Listing 12.4: Client-facing keepalive tuning |
| `ch12_Performance_Tuning` | `listing_12_05_buffer-size-tuning.conf` | Listing 12.5: Buffer size tuning |
| `ch12_Performance_Tuning` | `extra_02_compression-revisited-gzip-level-and-brotli.conf` | Compression Revisited: gzip Level and Brotli |
| `ch12_Performance_Tuning` | `listing_12_06_enabling-brotli-compression-requires-the-brotli.conf` | Listing 12.6: Enabling Brotli compression (requires the brotli module) |
| `ch12_Performance_Tuning` | `listing_12_07_enabling-http-2.conf` | Listing 12.7: Enabling HTTP/2 |
| `ch12_Performance_Tuning` | `listing_12_08_a-basic-load-test-1-000-requests-50-concurrent.sh` | Listing 12.8: A basic load test: 1,000 requests, 50 concurrent |
| `ch12_Performance_Tuning` | `listing_12_09_caching-file-descriptor-information.conf` | Listing 12.9: Caching file descriptor information |
| `ch12_Performance_Tuning` | `extra_03_connection-backlog-tuning.conf` | Connection Backlog Tuning |
| `ch13_Logging_and_Monitoring` | `listing_13_01_a-single-access-log-entry-in-the-default.txt` | Listing 13.1: A single access log entry in the default ‘combined’ format |
| `ch13_Logging_and_Monitoring` | `listing_13_02_a-custom-log-format-including-upstream-timing.conf` | Listing 13.2: A custom log format including upstream timing data |
| `ch13_Logging_and_Monitoring` | `listing_13_03_json-formatted-access-logs.conf` | Listing 13.3: JSON-formatted access logs |
| `ch13_Logging_and_Monitoring` | `listing_13_04_per-site-log-files.conf` | Listing 13.4: Per-site log files |
| `ch13_Logging_and_Monitoring` | `listing_13_05_excluding-health-check-requests-from-logs.conf` | Listing 13.5: Excluding health check requests from logs |
| `ch13_Logging_and_Monitoring` | `listing_13_06_watching-only-4xx-and-5xx-responses-in-real-time.sh` | Listing 13.6: Watching only 4xx and 5xx responses in real time |
| `ch13_Logging_and_Monitoring` | `listing_13_07_quick-log-analysis-one-liners.sh` | Listing 13.7: Quick log analysis one-liners |
| `ch13_Logging_and_Monitoring` | `listing_13_08_shipping-access-logs-directly-via-syslog.conf` | Listing 13.8: Shipping access logs directly via syslog |
| `ch13_Logging_and_Monitoring` | `listing_13_09_exposing-basic-status-metrics-restricted.conf` | Listing 13.9: Exposing basic status metrics, restricted to localhost only |
| `ch13_Logging_and_Monitoring` | `listing_13_10_example-stub-status-output.txt` | Listing 13.10: Example stub_status output |
| `ch13_Logging_and_Monitoring` | `listing_13_11_running-the-prometheus-exporter-as-a-sidecar.sh` | Listing 13.11: Running the Prometheus exporter as a sidecar container |
| `ch13_Logging_and_Monitoring` | `listing_13_12_a-minimal-error-rate-alerting-script.sh` | Listing 13.12: A minimal error-rate alerting script |
| `ch13_Logging_and_Monitoring` | `listing_13_13_running-goaccess-interactively-in-the-terminal.sh` | Listing 13.13: Running GoAccess interactively in the terminal |
| `ch13_Logging_and_Monitoring` | `listing_13_14_generating-a-static-html-report.sh` | Listing 13.14: Generating a static HTML report |
| `ch14_NGINX_with_Docker` | `listing_14_01_running-the-official-nginx-image.sh` | Listing 14.1: Running the official NGINX image |
| `ch14_NGINX_with_Docker` | `listing_14_02_mounting-a-custom-configuration-and-static.sh` | Listing 14.2: Mounting a custom configuration and static content |
| `ch14_NGINX_with_Docker` | `listing_14_03_a-dockerfile-for-a-custom-nginx-image.Dockerfile` | Listing 14.3: A Dockerfile for a custom NGINX image |
| `ch14_NGINX_with_Docker` | `listing_14_04_building-and-running-the-custom-image.sh` | Listing 14.4: Building and running the custom image |
| `ch14_NGINX_with_Docker` | `listing_14_05_a-two-service-docker-compose-setup.yaml` | Listing 14.5: A two-service Docker Compose setup |
| `ch14_NGINX_with_Docker` | `listing_14_06_proxying-to-a-container-by-its-service-name.conf` | Listing 14.6: Proxying to a container by its service name |
| `ch14_NGINX_with_Docker` | `listing_14_07_a-complete-frontend-api-database-stack-behind.yaml` | Listing 14.7: A complete frontend + API + database stack behind NGINX |
| `ch14_NGINX_with_Docker` | `listing_14_08_the-nginx-configuration-tying-the-stack-together.conf` | Listing 14.8: The NGINX configuration tying the stack together |
| `ch14_NGINX_with_Docker` | `listing_14_09_a-docker-compose-health-check-for-the-nginx.yaml` | Listing 14.9: A Docker Compose health check for the NGINX container |
| `ch14_NGINX_with_Docker` | `listing_14_10_explicitly-logging-to-stdout-stderr.conf` | Listing 14.10: Explicitly logging to stdout/stderr |
| `ch14_NGINX_with_Docker` | `listing_14_11_testing-and-reloading-configuration-inside.sh` | Listing 14.11: Testing and reloading configuration inside a running container |
| `ch14_NGINX_with_Docker` | `listing_14_12_a-multi-stage-dockerfile-build-with-node-js.Dockerfile` | Listing 14.12: A multi-stage Dockerfile: build with Node.js, serve with NGINX |
| `ch14_NGINX_with_Docker` | `listing_14_13_a-configuration-template-using-environment.conf.template` | Listing 14.13: A configuration template using environment variable placeholders |
| `ch14_NGINX_with_Docker` | `listing_14_14_supplying-the-values-via-docker-compose.yaml` | Listing 14.14: Supplying the values via Docker Compose |
| `ch14_NGINX_with_Docker` | `listing_14_15_bounding-nginxs-resource-usage-in-compose.yaml` | Listing 14.15: Bounding NGINX’s resource usage in Compose |
| `ch14_NGINX_with_Docker` | `listing_14_16_hardening-the-nginx-container-itself.yaml` | Listing 14.16: Hardening the NGINX container itself |
| `ch15_NGINX_with_Kubernetes` | `listing_15_01_installing-the-nginx-ingress-controller-via-helm.sh` | Listing 15.1: Installing the NGINX Ingress Controller via Helm |
| `ch15_NGINX_with_Kubernetes` | `listing_15_02_a-basic-ingress-resource.yaml` | Listing 15.2: A basic Ingress resource |
| `ch15_NGINX_with_Kubernetes` | `listing_15_03_path-based-routing-across-two-services.yaml` | Listing 15.3: Path-based routing across two services |
| `ch15_NGINX_with_Kubernetes` | `listing_15_04_using-annotations-to-control-underlying-nginx.yaml` | Listing 15.4: Using annotations to control underlying NGINX directives |
| `ch15_NGINX_with_Kubernetes` | `listing_15_05_enabling-tls-termination-on-an-ingress.yaml` | Listing 15.5: Enabling TLS termination on an Ingress |
| `ch15_NGINX_with_Kubernetes` | `listing_15_06_a-complete-production-style-ingress-for-a-multi.yaml` | Listing 15.6: A complete production-style Ingress for a multi-service application |
| `ch15_NGINX_with_Kubernetes` | `listing_15_07_a-canary-ingress-sending-10-of-traffic-to-a-new.yaml` | Listing 15.7: A canary Ingress sending 10% of traffic to a new version |
| `ch15_NGINX_with_Kubernetes` | `listing_15_08_only-allowing-the-ingress-controller-to-reach.yaml` | Listing 15.8: Only allowing the Ingress Controller to reach the API Pods directly |
| `ch15_NGINX_with_Kubernetes` | `listing_15_09_accessing-the-ingress-controllers-built.sh` | Listing 15.9: Accessing the Ingress Controller’s built-in metrics endpoint |
| `ch15_NGINX_with_Kubernetes` | `listing_15_10_automatically-scaling-the-api-deployment-between.yaml` | Listing 15.10: Automatically scaling the API deployment between 2 and 10 replicas based on CPU usage |
| `ch16_Troubleshooting` | `listing_16_01_a-systematic-approach-to-diagnosing-a-502.sh` | Listing 16.1: A systematic approach to diagnosing a 502 |
| `ch16_Troubleshooting` | `listing_16_02_checking-permissions-on-every-directory.sh` | Listing 16.2: Checking permissions on every directory in a path at once |
| `ch16_Troubleshooting` | `listing_16_03_dumping-the-fully-resolved-configuration.sh` | Listing 16.3: Dumping the fully resolved configuration for a specific server block |
| `ch16_Troubleshooting` | `listing_16_04_finding-whats-already-using-port-80.sh` | Listing 16.4: Finding what’s already using port 80 |
| `ch16_Troubleshooting` | `extra_01_configuration-test-passes-but-the-site-still.sh` | Configuration Test Passes, But the Site Still Doesn’t Work |
| `ch16_Troubleshooting` | `listing_16_05_following-a-redirect-chain-step-by-step.sh` | Listing 16.5: Following a redirect chain step by step |
| `ch16_Troubleshooting` | `listing_16_06_finding-your-slowest-recent-requests.sh` | Listing 16.6: Finding your slowest recent requests |
| `ch16_Troubleshooting` | `extra_02_large-file-uploads-failing.conf` | Large File Uploads Failing |
| `ch17_Real_World_Projects` | `extra_01_step-1-prepare-the-server.sh` | Step 1: Prepare the Server |
| `ch17_Real_World_Projects` | `listing_17_01_redirecting-both-http-and-the-www-subdomain.conf` | Listing 17.1: Redirecting both HTTP and the www subdomain to the canonical HTTPS domain |
| `ch17_Real_World_Projects` | `listing_17_02_enabling-the-site-and-provisioning-https.sh` | Listing 17.2: Enabling the site and provisioning HTTPS, exactly as in Chapter 9 |
| `ch17_Real_World_Projects` | `listing_17_03_the-complete-production-blog-configuration.conf` | Listing 17.3: The complete production blog configuration |
| `ch17_Real_World_Projects` | `listing_17_04_confirming-all-redirect-paths.sh` | Listing 17.4: Confirming all redirect paths behave correctly |
| `ch17_Real_World_Projects` | `listing_17_05_the-load-balanced-backend-pool-from-chapter-8s.conf` | Listing 17.5: The load-balanced backend pool (from Chapter 8’s patterns) |
| `ch17_Real_World_Projects` | `listing_17_06_rate-limiting-and-caching-zones-defined-once-at.conf` | Listing 17.6: Rate limiting and caching zones, defined once at the http level |
| `ch17_Real_World_Projects` | `listing_17_07_the-complete-dynamic-application-configuration.conf` | Listing 17.7: The complete dynamic application configuration |
| `ch17_Real_World_Projects` | `listing_17_08_the-projects-directory-layout.txt` | Listing 17.8: The project’s directory layout |
| `ch17_Real_World_Projects` | `listing_17_09_the-complete-docker-compose-orchestration.yaml` | Listing 17.9: The complete Docker Compose orchestration |
| `ch17_Real_World_Projects` | `listing_17_10_nginx-as-the-unified-api-gateway-for-three.conf` | Listing 17.10: NGINX as the unified API gateway for three independent services |
| `ch17_Real_World_Projects` | `listing_17_11_building-and-starting-the-entire-stack.sh` | Listing 17.11: Building and starting the entire stack |
| `ch17_Real_World_Projects` | `listing_17_12_shared-protection-logic-defined-once.conf` | Listing 17.12: Shared protection logic, defined once |
| `ch17_Real_World_Projects` | `extra_02_step-2-create-the-shared-password-file-once.sh` | Step 2: Create the Shared Password File Once |
| `ch17_Real_World_Projects` | `listing_17_13_a-wildcard-certificate-for-every.sh` | Listing 17.13: A wildcard certificate for every current and future staging subdomain |
| `ch17_Real_World_Projects` | `listing_17_14_one-projects-configuration-built-on-the-shared.conf` | Listing 17.14: One project’s configuration, built on the shared snippet |
| `ch17_Real_World_Projects` | `listing_17_15_a-second-project-this-time-proxying-to-a-backend.conf` | Listing 17.15: A second project, this time proxying to a backend instead of serving static files |
| `ch17_Real_World_Projects` | `listing_17_16_two-api-versions-running-on-entirely-separate.conf` | Listing 17.16: Two API versions, running on entirely separate backend deployments, served from one domain |
| `ch17_Real_World_Projects` | `listing_17_17_classifying-api-keys-into-tiers.conf` | Listing 17.17: Classifying API keys into tiers |
| `ch17_Real_World_Projects` | `listing_17_18_different-rate-limits-depending-on-subscription.conf` | Listing 17.18: Different rate limits depending on subscription tier |
| `ch17_Real_World_Projects` | `listing_17_19_a-simpler-more-portable-tiered-rate-limiting.conf` | Listing 17.19: A simpler, more portable tiered rate-limiting approach using separate locations |
| `appendix_E_Configuration_Recipes` | `recipe_01_redirect-http-to-https.conf` | Redirect HTTP to HTTPS |
| `appendix_E_Configuration_Recipes` | `recipe_02_redirect-www-to-non-www-or-vice-versa.conf` | Redirect www to Non-www (or Vice Versa) |
| `appendix_E_Configuration_Recipes` | `recipe_03_single-page-application-fallback.conf` | Single-Page Application Fallback |
| `appendix_E_Configuration_Recipes` | `recipe_04_basic-reverse-proxy-with-standard-headers.conf` | Basic Reverse Proxy with Standard Headers |
| `appendix_E_Configuration_Recipes` | `recipe_05_block-access-to-hidden-files.conf` | Block Access to Hidden Files |
| `appendix_E_Configuration_Recipes` | `recipe_06_a-simple-maintenance-page.conf` | A Simple Maintenance Page |
| `appendix_E_Configuration_Recipes` | `recipe_07_allow-only-specific-ips.conf` | Allow Only Specific IPs |
| `appendix_E_Configuration_Recipes` | `recipe_08_basic-rate-limiting.conf` | Basic Rate Limiting |
| `appendix_E_Configuration_Recipes` | `recipe_09_long-lived-caching-for-static-assets.conf` | Long-Lived Caching for Static Assets |
| `appendix_E_Configuration_Recipes` | `recipe_10_proxying-websocket-connections.conf` | Proxying WebSocket Connections |
| `appendix_E_Configuration_Recipes` | `recipe_11_a-minimal-load-balanced-upstream.conf` | A Minimal Load-Balanced Upstream |
| `appendix_E_Configuration_Recipes` | `recipe_12_essential-security-headers.conf` | Essential Security Headers |
| `appendix_F_Migrating_from_Apache` | `listing_F_01_a-typical-apache-virtual-host.apache.conf` | Listing F.1: A typical Apache virtual host |
| `appendix_F_Migrating_from_Apache` | `listing_F_02_the-equivalent-nginx-configuration.conf` | Listing F.2: The equivalent NGINX configuration |
| `appendix_F_Migrating_from_Apache` | `listing_F_03_nginx-as-a-transitional-reverse-proxy.conf` | Listing F.3: NGINX as a transitional reverse proxy in front of an unmodified Apache installation |
