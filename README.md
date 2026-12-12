# Peter Kam homepage

Angular 22 standalone components, zoneless change detection, signals, Bootstrap 5.3.8 and Bootstrap Icons 1.13.1. Home at `/`, lazy résumé at `/resume`, and TypeScript managed Functions at `/api/health`.

## Local development

Use Node 24.15 or a newer Node 24 release and npm. From the repository root:

```sh
npm ci
npm start
```

Open http://localhost:4200. For the API, install Azure Functions Core Tools v4, then in another terminal:

```sh
cd api
npm ci
cp local.settings.example.json local.settings.json
npm start
```

The frontend dev server proxies `/api` to port 7071. Test directly with `curl http://localhost:7071/api/health`. The current HTTP-only API does not require storage. If adding storage bindings, configure local storage/Azurite separately.

## Your content

Edit `src/app/profile.ts` for your biography, contact email, résumé experience, education, and skills. Empty résumé sections explicitly show that content is pending. The résumé includes a signal-based skill filter when skills are populated, and a print layout.

Add your real portrait to `public/images/`, update `portrait` and `portraitAlt` in `profile.ts`. The supplied SVG is a visibly labelled placeholder, not a photo of you. Replace it before publishing. No personal history or contact details have been invented.

## Verify

```sh
npm run check
npm --prefix api ci
npm --prefix api test
az bicep build --file infra/main.bicep --outfile /tmp/peterkam-web.json
```

The frontend production output is `dist/peterkam-web/browser`. `public/staticwebapp.config.json` is copied into it so `/resume` can be refreshed directly. API paths and static asset extensions are excluded from the SPA fallback. Node 22 is used by the managed API; Node 24 is used to build Angular.

## GitHub Actions and Azure setup

`.github/workflows/build.yml` verifies the frontend and API on pushes to `main` and pull requests.

Infrastructure and deployment are manual until their GitHub repository secrets are configured:

1. Configure an Azure Entra application with workload identity federation for `peterkam/public-web`. In the application's **Certificates & secrets → Federated credentials**, add a credential using **Other issuer** with these exact values for a workflow dispatched from `main`:
   - Issuer: `https://token.actions.githubusercontent.com`
   - Subject identifier: `repo:peterkam@5737236/public-web@1494261034:ref:refs/heads/main`
   - Audience: `api://AzureADTokenExchange`

   The subject includes immutable GitHub owner and repository IDs; a name-only subject will not match this repository's token. A run from another branch needs a matching branch-specific credential. If Azure login reports `AADSTS700213`, compare the issuer, subject, and audience with the federated token details in the job log. Grant the application permission to create the resource group and Static Web App, then add `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, and `AZURE_SUBSCRIPTION_ID` as GitHub Actions repository secrets.
2. Run the **Provision Static Web App** workflow. It compiles Bicep, creates the resource group in `westeurope`, validates the ARM deployment, runs what-if, and provisions a **Free** Static Web App. Keep `provision` false for a what-if-only run. Defaults: `rg-peterkam-web`, `peterkam-web`.
3. In Azure Portal, open the Static Web App and select **Manage deployment token**. Add that value as a GitHub Actions repository secret named `SWA_DEPLOYMENT_TOKEN`. Do not commit, print, or put it in ARM outputs.
4. Run the **Deploy Static Web App** workflow from a reviewed commit on `main`. It installs locked dependencies, verifies and builds the Angular frontend and TypeScript API, then deploys both.
5. Open the hostname returned by infrastructure deployment. Verify `/`, `/resume`, a direct refresh of `/resume`, and `/api/health`.

The Free tier includes globally distributed static assets, TLS and HTTP managed API functions. West Europe is the resource and managed API location, but frontend assets are distributed globally. No separate storage, monitoring, database, or paid hosting resource is provisioned. Do not run deployment before replacing personal content placeholders.

## Extend the API

This scaffold uses the file-based Functions Node programming model for SWA compatibility. Add a `function.json` folder and matching handler under `api/src`; use `health` as the example. Keep endpoints HTTP-only for managed SWA functions. Authentication, persistence, and additional endpoints are intentionally left for future features. Never put secrets in the Angular bundle; use SWA API application settings for server-side values.

## References

- [Angular version compatibility](https://angular.dev/reference/versions)
- [SWA API runtimes and configuration](https://learn.microsoft.com/en-us/azure/static-web-apps/configuration)
- [SWA build configuration](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration)
- [SWA hosting plans](https://learn.microsoft.com/en-us/azure/static-web-apps/plans)
