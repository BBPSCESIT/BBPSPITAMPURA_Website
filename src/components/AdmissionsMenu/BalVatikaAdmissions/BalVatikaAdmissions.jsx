import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import parse from "html-react-parser";
import InnerPageBanner from "../../Common/InnerPageBanner.jsx";
import assessmentPolicyBanner from "../../../assets/images/assessmentPolicyBanner.webp";
import { getAllData } from "../../../services/routes.services.js";
import constants from "../../../services/constants.js";
import "./BalVatikaAdmissions.css";

const BalVatikaAdmissions = () => {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    const fetchPageData = async () => {
      try {
        const res = await getAllData("admissions");
        if (res?.data?.length > 0) {
          setPageData(res.data[0]);
        }
      } catch (error) {
        console.error("Admissions API Error:", error);
      }
    };
    fetchPageData();
  }, []);

  return (
    <>
      <InnerPageBanner
        pageBannerImg={
          pageData?.field_upload_banner_image_admiss
            ? `${constants.Image_BASE_URL}${pageData.field_upload_banner_image_admiss}`
            : assessmentPolicyBanner
        }
        pageTitle={pageData?.title ? parse(pageData.title) : "Admissions"}
      />
      <div className="bv-admissions-page">
      <Helmet>
        <title>Pre-School / Bal Vatika-1 Admission 2027-28 | BBPS Pitampura</title>
      </Helmet>

      <div className="container">
        <header className="hero" style={{ marginBottom: "24px" }}>
          <span className="badge">Admissions Open · 2027-28</span>
          <h1>Pre-School / Bal Vatika-1 Admission 2027-28</h1>
          <p>
            At Bal Bharati Public School, Pitampura, admissions are conducted through a
            transparent, fair, and well-defined process guided by the Directorate of
            Education (DoE), Government of NCT of Delhi.
          </p>
         
        </header>

        {/* <div className="facts">
          <div className="fact">
            <b>240</b>
            <span>Total seats</span>
          </div>
          <div className="fact">
            <b>1–28 Dec</b>
            <span>Online registration 2026</span>
          </div>
          <div className="fact">
            <b>01.04.2023 – 31.03.2024</b>
            <span>Date of birth range</span>
          </div>
        </div> */}

        <div className="layout">
          <main>
            <section className="card">
              <h2>Eligibility &amp; Criteria</h2>
              <p className="sub-title">
                For Pre-School / Bal Vatika-1 Registration – 2027-28
              </p>
              <ul>
                <li>
                  <b>Age Criteria:</b> Age of the child as on 31.03.2027 should be
                  3+ years (i.e. born between <b>01.04.2023</b> and{" "}
                  <b>31.03.2024</b>).
                </li>
                <li>
                  <b>Neighbourhood Distance:</b> Children residing beyond 8 kms
                  shall be admitted only in case vacancies remain unfilled after
                  considering all the students within 8 kms. Distance shall be
                  measured from the school&apos;s Main Gate No. 1 using Google Maps
                  aerial distance.
                </li>
                <li>
                  <b>Categories:</b> Alumni Category (passed Class XII from
                  Pitampura Unit), Sibling Category (elder sibling currently
                  studying in Pitampura Unit), and Staff Category (regular employees
                  of Pitampura Unit).
                </li>
              </ul>
            </section>

            <section className="card">
              <h2>Important Instructions</h2>
              <p className="sub-title">
                For filling the online application form for Pre-School / Bal
                Vatika-1 Admission 2027-28
              </p>
              <ol className="inst">
                <li>
                  Age of the child as on 31.03.2027 should be 3+ years (i.e. born
                  between 01.04.2023 and 31.03.2024).
                </li>
                <li>
                  Please visit the school website before filling up the form for
                  detailed information about the school.
                </li>
                <li>
                  Kindly ensure that the mobile number provided is the same as the
                  one linked to the Aadhaar cards of both the parents and the student.
                </li>
                <li>
                  Kindly ensure that the names of the student and parents are spelt
                  exactly as they appear on their Aadhaar Cards/Voter ID/Passport.
                </li>
                <li>Incomplete or incorrect applications shall be rejected.</li>
                <li>All the fields marked with * are mandatory and must be filled.</li>
                <li>The payment mode is ONLINE only.</li>
                <li>
                  Please retain the Transaction ID and the Application Number
                  received through SMS for any further correspondence.
                </li>
                <li>
                  Children residing beyond 8 kms shall be admitted only in case
                  vacancies remain unfilled after considering all the students within
                  8 kms.
                </li>
                <li>
                  The distance shall be measured from the school&apos;s Main Gate No.
                  1 to your residence address using Google Maps aerial distance. Any
                  discrepancy in the distance shall lead to cancellation of the
                  application form/admission.
                </li>
                <li>
                  <b>Alumni Category:</b> Applicants seeking admission under the
                  Alumni Category must have passed Class XII from the Pitampura Unit
                  and are required to produce their Alumni Registration Number
                  during document verification. For registration on the Alumni Portal,
                  alumni may contact Mr. Anuj Gupta, President, Alumni Association,
                  Bal Bharati Public School, Pitampura.
                </li>
                <li>
                  <b>Sibling Category:</b> Applicants applying under the Sibling
                  Category must have an elder sibling currently studying in the
                  Pitampura Unit. The latest fee slip of the sibling must be
                  submitted during document verification.
                </li>
                <li>
                  <b>Staff Category:</b> Applicants applying under the Staff Category
                  must be regular employees of the Pitampura Unit and may be required
                  to provide relevant employment credentials at the time of
                  verification.
                </li>
                <li>
                  Please note that Balvatika I classes will be conducted at the
                  Nursery School Building located in the Maulana Azad Campus during
                  the academic session. Students will be shifted to the Main Campus
                  on promotion to Balvatika II.
                </li>
                <li>
                  <b>Proof of Residence</b> shall be any of the following documents.
                  Please note that the residential address should be the same as
                  mentioned in the documents provided below. The relevant document
                  MUST be available with the parent at the time of document
                  verification for admission purposes:
                  <ol type="i">
                    <li>
                      <b>Aadhaar Card / UID Card:</b> In the name of both parents and
                      the child (address should be the same in all three Aadhaar
                      cards).
                    </li>
                    <li>
                      <b>Voter ID Card:</b> In the name of both parents (address
                      should be the same in both parents&apos; Voter ID cards).
                    </li>
                    <li>
                      <b>Electricity Bill or Water Bill:</b> Not older than three
                      months, in the name of either parent, reflecting the same
                      residential address as provided in the application/registration
                      form.
                    </li>
                    <li>
                      <b>Passport:</b> Of the parent(s) and the child, reflecting the
                      same residential address as provided in the
                      application/registration form.
                    </li>
                  </ol>
                </li>
                <li>
                  No documents or hard copy of the form are required to be submitted
                  in the school after filling the online form.
                </li>
                <li>
                  While filling the online form:
                  <ol type="i">
                    <li>
                      Please ensure that the passport-sized photograph of your ward
                      is uploaded.
                    </li>
                    <li>The photograph must have a white background.</li>
                    <li>The maximum file size should be 40 KB.</li>
                    <li>
                      Please download and save a copy of the completed application
                      form after submitting it online. To download the PDF, visit the
                      school website, click on &ldquo;Already Registered&rdquo; and
                      access the submitted form.
                    </li>
                  </ol>
                </li>
                <li>
                  Duplicate applications will not be accepted. If multiple
                  applications are submitted for the same child, both applications
                  shall be treated as invalid and may lead to cancellation of the
                  registration.
                </li>
                <li>NO EDITING IS POSSIBLE in the form after submission.</li>
                <li>
                  In case of any error in the form, follow the steps as given below:
                  <ol type="i">
                    <li>Fill a NEW FORM by making a fresh payment.</li>
                    <li>A new registration number will be generated.</li>
                    <li>
                      For deletion of an existing registration number, parents are
                      required to submit their request through the online form at{" "}
                      <a
                        href="https://forms.gle/TPsUgEB4MSVbYqar8"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#067a78", fontWeight: 600 }}
                      >
                        https://forms.gle/TPsUgEB4MSVbYqar8
                      </a>
                      .
                    </li>
                    <li>
                      The school will process requests received through the form only.
                      Requests sent via email, telephone or any other mode will not be
                      considered.
                    </li>
                    <li>
                      It is mandatory to inform the school about the filling of a
                      duplicate form; otherwise, it will be treated as a duplicate and
                      may lead to cancellation.
                    </li>
                    <li>
                      Please note that old registration numbers will be deleted only
                      after the closure of the online registration process/form
                      submission window.
                    </li>
                  </ol>
                </li>
                <li>
                  <b>DATE OF BIRTH CERTIFICATE OF THE CHILD:</b> It must have the
                  name of the child and the parents as submitted in the registration
                  form.
                </li>
                <li>
                  For any other query, please write to{" "}
                  <a
                    href="mailto:info@pp.balbharati.org"
                    style={{ color: "#067a78", fontWeight: 600 }}
                  >
                    info@pp.balbharati.org
                  </a>
                  .
                </li>
              </ol>
              <div className="note">
                <b>Important Note:</b> DO NOT refresh the page while making an
                ONLINE payment. Please do not press the back arrow on the address
                bar.
              </div>
              <div className="apply">
                <p className="lead" style={{ marginBottom: "8px" }}>
                  Online Link for PS / BV-1 Admission (2027-28)
                </p>
                <a className="btn" href="https://bbpsconnect.org/admission/#/selectsession?school=2">
                  Click here to apply
                </a>
              </div>
            </section>

            <div className="quote">
              “Bal Bharati: Where Every Step Is a Leap Towards Excellence.”
            </div>
            <div className="notice">
              <b>Notice:</b> Admissions are subject to eligibility criteria,
              availability of seats, and applicable guidelines issued by the
              Directorate of Education and other competent authorities from time to
              time.
            </div>
          </main>
        </div>
      </div>
    </div>
    </>
  );
};

export default BalVatikaAdmissions;