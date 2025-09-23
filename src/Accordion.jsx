import AccordionItem from "./AccordionItem";
import { useState } from "react";
const Accordion = ({ faqs }) => {
  const [isOpenID, setIsOpenID] = useState(null);

  const handleOpen = (id) => {
    console.log(id);
    setIsOpenID(isOpenID === id ? null : id); //আমার আগে থেকে যে খোলা (open) আইটেম আছে তার আইডি, সেটা কি আমি এখন ক্লিক করা আইডির সমান?? যদি সমান হয় → তাহলে null করে দাও। মানে "বন্ধ করে দাও"। যদি সমান না হয় → তাহলে নতুন ওই id টাকে খোলা (open) আইডি হিসেবে সেট করো।
  };

  return (
    <div className="accordion">
      {faqs.map((faq, i) => (
        <AccordionItem
          faq={faq}
          key={i}
          isOpenID={isOpenID}
          handleOpen={handleOpen}
        />
      ))}
    </div>
  );
};

export default Accordion;
