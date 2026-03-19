import {
  useNavigate,
  Form,
  useNavigation,
  useActionData,
  json,
  redirect
} from "react-router-dom";

import classes from "./EventForm.module.css";

function EventForm({ method, event }) {
  //? The useNavigate hook is used to programmatically navigate to different routes within your application. This is particularly useful when you need to change routes as a result of some action or condition in your application logic, rather than just through user interactions like clicking a link.
  const navigate = useNavigate();

  //? he useActionData hook in React Router is used to access the data returned by an action function after a form submission. This hook is particularly useful for handling server-side validation, displaying error messages, or processing data that was returned from the action.
  const data = useActionData();

  //? The useNavigation hook provides information about the navigation state. This can be useful for showing loading indicators or performing other actions based on the navigation state.
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  function cancelHandler() {
    navigate("..");
  }

  //? Adding defaultValue as facthing the default data ad editform renders
  return (
    <Form method={method} className={classes.form}>
      {/* Mapping the Object.Value with data.error which is coming form backend and rendering as a list */}
      {data && data.errors && (
        <ul>
          {Object.values(data.errors).map((err) => (
            <li key={err}>{err}</li>
          ))}
        </ul>
      )}
      <p>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          //required
          defaultValue={event ? event.title : ""}
        />
      </p>
      <p>
        <label htmlFor="image">Image</label>
        <input
          id="image"
          type="url"
          name="image"
          // required
          defaultValue={event ? event.image : ""}
        />
      </p>
      <p>
        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          name="date"
          //required
          defaultValue={event ? event.date : ""}
        />
      </p>
      <p>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="5"
          //required
          defaultValue={event ? event.description : ""}
        />
      </p>
      <div className={classes.actions}>
        <button type="button" onClick={cancelHandler} disabled={isSubmitting}>
          Cancel
        </button>
        <button disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Save"}
        </button>
      </div>
    </Form>
  );
}

export default EventForm;

//? just like loader for fecting the data we ca use action for sending the data on backend
export async function action({ request, params }) {
  const method = request.method;
  const data = await request.formData();

  const eventData = {
    title: data.get("title"),
    image: data.get("image"),
    date: data.get("date"),
    description: data.get("description"),
  };

  //? specfying the url as per the method call like if its "post" and if its "patch"
  let url = "http://localhost:8080/events";

  //? for pathch method the below condition excute and the below url will trigger.
  if (method === 'PATCH') {
    const eventId = params.eventId;
    url = "http://localhost:8080/events/" + eventId;
  }

  //? Resusing Action via Request Method like the we can use mutiple method use for request new request also sae request foe editing
  const response = await fetch(url, {
    method: method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(eventData),
  });

  //? This is for validating on the base of the validation provide form the backend refer the EventForm.js for implementation of validation
  if (response.status === 422) {
    return response;
  }

  if (!response.ok) {
    throw json({ message: "Could not save event." }, { status: 500 });
  }
  //? object provide by the router to navigate to the specific routes
  return redirect("/events");
}
