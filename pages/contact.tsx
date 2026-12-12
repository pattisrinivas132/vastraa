import { useState, type FormEvent } from "react";
import { Seo } from "@/components/Seo";
export default function Contact() {
  const [done, setDone] = useState(false);
  function download(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body =
      "Vastraa & Khoo — Studio enquiry\n\nFrom: " +
      data.get("email") +
      "\n\n" +
      data.get("brief") +
      "\n";
    const url = URL.createObjectURL(
      new Blob([body], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "vastra-studio-enquiry.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDone(true);
  }
  return (
    <div className="wrap contact-page">
      <Seo
        title="Studio Enquiries"
        description="Prepare a project enquiry for a Vastraa & Khoo storefront presentation."
        path="/contact/"
      />
      <div className="page-heading">
        <p className="kicker">
          <span />
          Contact the studio
        </p>
        <h1>
          Studio <em>enquiries.</em>
        </h1>
        <p>
          Planning a collection or a storefront? Download a brief to share with
          your studio contact.
        </p>
      </div>
      <form
        onSubmit={download}
        onChange={() => setDone(false)}
        className="contact-form"
      >
        <label>
          Your email
          <input name="email" autoComplete="email" type="email" required />
        </label>
        <label>
          What do you have in mind?
          <textarea rows={5} name="brief" maxLength={5000} required />
        </label>
        <button className="btn dark">Download enquiry</button>
        <p role="status">
          {done ? "Your enquiry draft is ready to share." : ""}
        </p>
      </form>
    </div>
  );
}
