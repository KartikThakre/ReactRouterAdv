import { useRouteLoaderData } from "react-router-dom";
import EventForm from "../components/EventForm";



function EditEventPage() {
  const data = useRouteLoaderData('event-details');
  //? here we are setting the method props as "patch" for only updating the editedEvent
  return <EventForm event={data.event} method="patch" />;
}

export default EditEventPage;
