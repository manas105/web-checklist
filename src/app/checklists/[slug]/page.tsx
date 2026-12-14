import { notFound } from "next/navigation";
import ChecklistClient from "@/components/checklist/ChecklistClient";
import { buttonChecklist } from "@/data/checklists/button";
import { inputChecklist } from "@/data/checklists/input";
import { modalChecklist } from "@/data/checklists/modal";
import { dropdownChecklist } from "@/data/checklists/dropdown";
import { tableChecklist } from "@/data/checklists/table";
import { menuChecklist } from "@/data/checklists/menu";
import { toggleChecklist } from "@/data/checklists/toggle";
import { notificationsChecklist } from "@/data/checklists/notifications";

import { accordionChecklist } from "@/data/checklists/accordion";
import { tabsChecklist } from "@/data/checklists/tabs";
import { typographyChecklist } from "@/data/checklists/typography";
import { radioChecklist } from "@/data/checklists/radio";

import { loginChecklist } from "@/data/checklists/login";
import { onboardingChecklist } from "@/data/checklists/onboarding";
import { addingToCartChecklist } from "@/data/checklists/adding-to-cart";
import { creatingPasswordChecklist } from "@/data/checklists/creating-password";

import { settingsChecklist } from "@/data/checklists/settings";
import { emptyStateChecklist } from "@/data/checklists/empty-state";
import { notFoundChecklist } from "@/data/checklists/404";
import { faqChecklist } from "@/data/checklists/faq";

import { checkboxChecklist } from "@/data/checklists/checkbox";
import { datePickerChecklist } from "@/data/checklists/date-picker";
import { sliderChecklist } from "@/data/checklists/slider";
import { stepperChecklist } from "@/data/checklists/stepper";

import { drawerChecklist } from "@/data/checklists/drawer";
import { alertChecklist } from "@/data/checklists/alert";
import { skeletonChecklist } from "@/data/checklists/skeleton";
import { toastChecklist } from "@/data/checklists/toast";
import { tooltipChecklist } from "@/data/checklists/tooltip";
import { cardChecklist } from "@/data/checklists/card";

// Temporary mock database lookup until we add more checklists
const getChecklist = (slug: string) => {

  const checklists = {
    button: buttonChecklist,
    input: inputChecklist,
    modal: modalChecklist,
    dropdown: dropdownChecklist,
    table:tableChecklist,
    menu:menuChecklist,
    toggle:toggleChecklist,
    Notification: notificationsChecklist,
    accordion: accordionChecklist,
    "tab-bar": tabsChecklist, // mapped to match "Tab bar" slug
    typography: typographyChecklist,
    radio: radioChecklist,
    login: loginChecklist,
    onboarding: onboardingChecklist,
    "adding-to-cart": addingToCartChecklist,
    "creating-password": creatingPasswordChecklist,
    settings: settingsChecklist,
    "empty-state": emptyStateChecklist,
    "404": notFoundChecklist,
    faq: faqChecklist,
    checkbox: checkboxChecklist,
    "date-picker": datePickerChecklist,
    slider: sliderChecklist,
    stepper: stepperChecklist,
    drawer: drawerChecklist,
    alert: alertChecklist,
    skeleton: skeletonChecklist,
    toast: toastChecklist,
    tooltip: tooltipChecklist,
    card: cardChecklist,
  };
  return checklists[slug as keyof typeof checklists] || null;
};

// 1. Change params to a Promise type
export default async function ChecklistPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> 
}) {
  // 2. Await the params before accessing slug
  const resolvedParams = await params;
  const data = getChecklist(resolvedParams.slug);

  if (!data) {
    notFound();
  }

  return <ChecklistClient data={data} />;
}