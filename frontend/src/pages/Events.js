// import {Link} from "react-router-dom"

// const DUMMYEVENTS = [
//   { id: "e1", title: "Another Events" },
//   { id: "e2", title: "Some Events" },
//   { id: "e3", title: "Some Another Events" },
// ];

// function EventsPage() {
//   return (
//     <>
//       <h1>EventsPage</h1>
//       <ul>
//         {DUMMYEVENTS.map((dummy) => (
//           <li key={dummy.id}>
//             <Link to={dummy.id}>{dummy.title}</Link>
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }

// export default EventsPage;

//? Using Data from a Loader in the route component
//? Here the loader we can use fro the component which are in same or lower level as considering the routes & for higher level it will give the undefined bcoz its not application for higher routs or higher component.

import { useLoaderData,json } from "react-router-dom";
import EventsList from "../components/EventsList";

function EventsPage() {
  //? The useLoaderData hook is a React Router hook used to access the data that was preloaded by a route loader function. This is particularly useful for server-side rendering (SSR) and data-fetching scenarios where you want to load data before rendering the component.
  const data = useLoaderData();
  const events = data.events;
  return <EventsList events={events} />;
}

export default EventsPage;

export async function loader() {
  const response = await fetch("http://localhost:8080/events");

  if (!response.ok) {
    //? Handling the response of URL as well the status form backend
    // throw new Response(
    //   JSON.stringify({ message: " Could not fetch events!!!" }),
    //   { status: 500 }
    // );
    //? write the message & status in the json object like below to avoid the using of JSON object manually
    return json(
        {
        message: " Could not fetch events!!!" },
        {
            status : 500,
        }
    )
  } else {
    return response;
  }
}
