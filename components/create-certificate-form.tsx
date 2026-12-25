"use client";

import { useActionState } from "react";
import { createCertificate } from "@/app/actions";

const initialState: { error?: string } = {};

export function CreateCertificateForm() {
  const [state, action, pending] = useActionState(createCertificate, initialState);

  return (
    <form className="admin-form certificate-form" action={action}>
      <div className="form-section-title"><span>01</span><div><h2>Certificate details</h2><p>Enter the information exactly as it appears on the credential.</p></div></div>
      <div className="form-grid">
        <div className="field"><label htmlFor="certificateType">CERTIFICATE TYPE *</label><select id="certificateType" name="certificateType" required defaultValue="Licence"><option>Licence</option><option>GMDSS</option><option>Ship Security Officer</option></select></div>
        <div className="field"><label htmlFor="recipientName">RECIPIENT NAME *</label><input id="recipientName" name="recipientName" required maxLength={160} /></div>
        <div className="field"><label htmlFor="certificateNumber">CERTIFICATE NUMBER *</label><input id="certificateNumber" name="certificateNumber" required maxLength={100} placeholder="e.g. CERT-2025-001" /></div>
        <div className="field"><label htmlFor="issuerName">ISSUING ORGANIZATION *</label><input id="issuerName" name="issuerName" required maxLength={180} /></div>
        <div className="field"><label htmlFor="rank">RANK *</label><input id="rank" name="rank" required maxLength={120} /></div>
        <div className="field"><label htmlFor="nationality">NATIONALITY *</label><input id="nationality" name="nationality" required maxLength={100} /></div>
        <div className="field full-field"><label htmlFor="limitation">LIMITATION *</label><input id="limitation" name="limitation" required maxLength={500} /></div>
        <div className="field"><label htmlFor="issuedOn">ISSUE DATE *</label><input id="issuedOn" name="issuedOn" type="date" required /></div>
        <div className="field"><label htmlFor="expiresOn">EXPIRY DATE *</label><input id="expiresOn" name="expiresOn" type="date" required /></div>
        <div className="field full-field"><label htmlFor="details">ADDITIONAL DETAILS <span className="optional-label">OPTIONAL</span></label><textarea id="details" name="details" rows={3} maxLength={3000} placeholder="Any additional information to display on the public record" /></div>
        <div className="field full-field"><label htmlFor="photo">RECIPIENT PHOTO *</label><input id="photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp" required /><span className="input-hint">JPEG, PNG, or WebP. Maximum file size 4 MB.</span></div>
      </div>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="primary-button form-submit" disabled={pending}>{pending ? "Saving record..." : "Save record & generate QR"} <span>↗</span></button>
    </form>
  );
}
