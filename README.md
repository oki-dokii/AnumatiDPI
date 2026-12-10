# AnumatiDPI

A mobile-friendly React demo of a consent exchange between LIC Insurance (Host) and Kaveri Hospital (Guest). Resources and tokens are fictional. State is held in memory. Refresh to start a fresh demo.

## Run locally

With Node.js 18+ and npm installed, run `npm ci`, then `npm run dev` and open the URL printed by Vite. Run `npm run build` to create the static site in dist/.

## Try the flow

1. As Host, select a claim receipt and submit it.
2. Switch to Guest and open View consent. Review the permission and token, choose Approve or Reject, then save. Both roles can view and update the decision.
3. Open the three-dot actions menu. Cancel revocation once, then confirm. Switch roles to verify that connection actions are locked.

## Recording

[Watch the mobile-width web demo](demo.mp4).
