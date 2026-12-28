# Requirements

The main construction, online planning and callback forms use Enquiry.tsx. Keep the per-mode React key and bvs_draft session key distinct. Name and location are required for construction and planning. Optional dimensions drive the integrated plot. The preview, copy and explicit WhatsApp actions all use the same localized message. The guided brief and PDF are available separately.

Brief.tsx stores values by stable field ID in React memory. English option keys are independent of translated display labels. Update src/schema.ts and src/options.json together. Quick mode skips technical pages. Detailed mode offers all ten steps. Online mode prioritizes plot information and rooms. Hidden fields remain editable upon returning to a branch and are excluded from the generated message.

src/core.ts stores square-foot factors. Tools.tsx scales the preview to the longer side. Irregular plots use notes. Budget arithmetic uses only customer-entered numbers. export.ts lazy loads html2canvas and jsPDF for local page rendering. The PDF uses structured form values. Manual edits affect the message only. WhatsApp has to be opened explicitly and files attached manually. Long messages can be copied if the phone limits link length.
