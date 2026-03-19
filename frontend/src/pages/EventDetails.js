import { json, useRouteLoaderData, redirect } from "react-router-dom";
import EventItem from "../components/EventItem";

function EventsDetailsPage() {
  //? The useRouteLoaderData hook in React Router is used to access the data loaded by a specific route's loader function. This is particularly useful when you need to access the data loaded by a parent route from a child component, ensuring that you can leverage data preloaded higher up in the routing hierarchy.
  //? The same id we have to pass in the useRouteLoaderData Hook as we mention in app.js line no 67
  const data = useRouteLoaderData("event-details");

  console.log(data);

  //const params = useParams();
  return (
    // <>
    // <h1>EventsDetailsPage</h1>
    // <p>Event-ID: {params.eventsId}</p>
    // </>
    <EventItem event={data.event} />
  );
}

export default EventsDetailsPage;

//? fetching the data for EventsDetailsPage using loader
export async function loader({ request, params }) {
  const id = params.eventId;
  console.log(id);

  const response = await fetch("http://localhost:8080/events/" + id);

  if (!response.ok) {
    throw json(
      { message: "Could not fetch the selected events" },
      {
        status: 500,
      }
    );
  } else {
    return response;
  }
}

// for deleting the event writing the action function in the EventItem.js pages
export async function action({ params,request }) {
  const eventId = params.eventId;
  const response = await fetch("http://localhost:8080/events/" + eventId,{
    method : request.method,
  });

  if (!response.ok) {
    throw json(
      { message: "Could not delete" },
      {
        status: 500,
      }
    );
  }
  return redirect("/events");
}
