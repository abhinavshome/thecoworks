import type { Metadata } from "next";
import ContactUs from "./ContactUs";

export const metadata: Metadata = {
  title:
    "Space Area Calculator, Office Fitout Calculator - Coworking Revenue Management.",
  description:
    "At thecoworks.com user can calculate coworking marketing expenses, fitout cost, office space area calculator and many more ai tools. Contact us for office fitout at lowest cost.",
};

export default function Page() {
  return <ContactUs />;
}
