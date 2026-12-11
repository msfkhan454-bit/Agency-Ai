import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";

const ContactUs = () => {
  const onSubmit = async (event) =>{

 event.preventDefault();
  
    const formData = new FormData(event.target);

    formData.append("access_key", "5fc2c25f-fee3-4d17-8990-4cd918368ffa");

    try{

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
     toast.success('thank you for your submission!')
      event.target.reset();
    } else {
      toast.error(data.message)
    }


    } catch (error){
    toast.error(error.message)
    }



  }
  return (
    <div
      id="contact"
      className="page-section flex flex-col items-center gap-7 px-4 sm:px-12
    lg:px-24 xl:px-40 text-gray-700 dark:text-white"
    >
      <Title
        title="Reach out to us"
        desc="from strategy to execution, we craft
     digital solutions that move your business forward."
      />

      <form onSubmit={onSubmit} className="contact-form grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full">

        <div>
          <label htmlFor="contact-name">Your name</label>
          <div
            className="flex pl-3 rounded-lg border border-gray-300
        dark:border-gray-600"
          >
            <img src={assets.person_icon} alt="" aria-hidden="true" />
            <input 
              id="contact-name" type="text" name="name"
              placeholder="Enter your name"
              className="w-full
            p-3 text-sm outline-none"
             required/>
          </div>
        </div>

         <div>
          <label htmlFor="contact-email">Email address</label>
          <div
            className="flex pl-3 rounded-lg border border-gray-300
        dark:border-gray-600"
          >
            <img src={assets.email_icon} alt="" aria-hidden="true" />
            <input  name="email"
              id="contact-email"
              type="email"
              placeholder="Enter your email"
              className="w-full
            p-3 text-sm outline-none"
            required/>
          </div>
        </div>
         
         <div className="sm:col-span-2">
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={8} placeholder="Enter your message" className="w-full
            p-3 text-sm outline-none rounded-lg border border-gray-300
            dark:border-gray-600"required/>
         </div>
          <button type='submit' className="agency-btn agency-btn--primary w-max">
            Submit <img src={assets.arrow_icon} alt='' className="w-4"/>
          </button>
      </form>
      <p className="contact-success" hidden role="status">Thanks for reaching out. We’ll be in touch soon.</p>
    </div>
  );
};

export default ContactUs;
