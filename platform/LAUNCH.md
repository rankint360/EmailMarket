# Leadivor launch setup

The public site serves landing, product and pilot pricing pages. Build it with npm run build followed by node dist/src/build-site.js from platform/. Output is public-site/.

render.yaml proposes a free static site, two minimum-tier web services, one minimum-tier delivery worker and the smallest PostgreSQL plan. Runtime URLs must use a dedicated inherited emailmarket_app login. Use a migration connection only in a one-shot migration job. Create the database, run migrations, provision the runtime login, then configure the runtime URLs before activating app services.

The owner service requires ADMIN_HOST, ADMIN_NAME, ADMIN_KEY and ADMIN_GATEWAY_KEY. Its liveness endpoint is available to Render health probes; all dashboard assets and data require the owner gateway. Configure a DNS provider gateway to allow only the owner's MFA-protected identity and inject the gateway key. The customer service has no owner credentials.

The delivery worker supports the official AWS SES v2 SDK with automatic retries disabled. Configure an approved region, sending identity, configuration set and narrowly scoped AWS credentials. Keep DELIVERY_WORKSPACES restricted to approved tenants. Feed authenticated normalized provider events to the existing feedback endpoint. SES send acceptance alone does not establish delivery. Live SES verification and raw SNS event normalization are still required.

Point leadivor.com, app.leadivor.com and admin.leadivor.com to the hostnames returned by Render after creation. Use the owner gateway for the admin hostname. Verify TLS, DNS ownership, signup, owner denial with a customer session, campaign scheduling, a seed send, complaint handling and backup recovery before opening the beta.

The website uses hello@leadivor.com as the pilot contact. Provision that mailbox or replace the address before publication.

Provision the runtime credential after migrations with node dist/src/provision-runtime.js. Supply MIGRATION_DATABASE_URL and DATABASE_URL through secure environment settings. The script creates or rotates emailmarket_runtime, grants app membership and verifies its restricted role. Rotation requires updating all app and worker services with the same runtime URL.
