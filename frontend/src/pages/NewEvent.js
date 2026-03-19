import {json, redirect } from "react-router-dom"
import EventForm from "../components/EventForm";


function NewEventPage() {
//? here we are setting the method props as "post" for only updating the editedEvent

  return <EventForm method="post" />;
}

export default NewEventPage;

// ? Here the action function shiftef to the EventForm.js for inhancing the performance of data fetching and sending the data on backend
//? just like loader for fecting the data we ca use action for sending the data on backend
// export async function action({ request, params }) {
//     const data = await request.formData();
   
//     const eventData = {
//       title: data.get("title"),
//       image: data.get("image"),
//       date: data.get("date"),
//       description: data.get("description"),
//     };
   
//     const response = await fetch("http://localhost:8080/events", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(eventData),
//     });

//    //? This is for validating on the base of the validation provide form the backend refer the EventForm.js for implementation of validation
//     if(response.status === 422){
//         return response;
//     }


//     if (!response.ok) {
//       throw json({ message: "Could not save event." }, { status: 500 });
//     }
// //? object provide by the router to navigate to the specific routes
//     return redirect('/events');
//   }