// Challenge / Exercise

// 1. Add five new (dummy) page components (content can be simple <h1> elements)
//    - HomePage
//    - EventsPage
//    - EventDetailPage
//    - NewEventPage
//    - EditEventPage
// 2. Add routing & route definitions for these five pages
//    - / => HomePage
//    - /events => EventsPage
//    - /events/<some-id> => EventDetailPage
//    - /events/new => NewEventPage
//    - /events/<some-id>/edit => EditEventPage
// 3. Add a root layout that adds the <MainNavigation> component above all page components
// 4. Add properly working links to the MainNavigation
// 5. Ensure that the links in MainNavigation receive an "active" class when active
// 6. Output a list of dummy events to the EventsPage
//    Every list item should include a link to the respective EventDetailPage
// 7. Output the ID of the selected event on the EventDetailPage
// BONUS: Add another (nested) layout route that adds the <EventNavigation> component above all /events... page components

import { RouterProvider, createBrowserRouter } from "react-router-dom";
import HomePage from "./pages/Home";
import EventsPage, { loader as eventsLoader, loader } from "./pages/Events";
import EventsDetailsPage, {
  loader as eventDetailsLodaer,action as deleteEventAction,
  action
} from "./pages/EventDetails";
import NewEventPage from "./pages/NewEvent";
import EditEventPage from "./pages/EditEvent";
import NewsletterPage, { action as newsletterAction } from "./pages/Newsletter";
import RootLayout from "./pages/Root";
import EventsRootLayout from "./pages/EventsRootLayout";
import ErrorPage from "./pages/Error";
import { action as manipulateEventAction } from "../src/components/EventForm";

//? makeing all the path ans relative route (i.e without slash) and also use index: true to make the HomePage as a default page
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    // Here we define the custom error by using errorElement on the root level so its will cover all the level of children and his parent also
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      // Here we just add a Wrapper component for all the events route as EventsRootLayout so "events" is the basic root path and further dont need to use that..
      {
        path: "events",
        element: <EventsRootLayout />,
        children: [
          {
            index: true,
            element: <EventsPage />,
            // by using loader we can fetch the data from backend and provide more leaniner code to the component's
            loader: eventsLoader,
          },
          // As we are having the child EditEventPage of EventsDetailsPage so we can wrap into ib the nested route as given below

          // {
          //   path: ":eventsId",
          //   element: <EventsDetailsPage />,
          //   loader: eventDetailsLodaer,
          // },

          // the same loader we can use as we are passing the same data from parent to child component or the other components
          // passing id here for getting the exact match id data in the EditDeatils.js
          {
            path: ":eventId",
            id: 'event-details',
            loader: eventDetailsLodaer,
            children: [
              {
                index: true,
                element: <EventsDetailsPage />,
                action : deleteEventAction
              },
              { path: "edit", element: <EditEventPage />, action: manipulateEventAction },
            ],
          },
          // specify the action for sending the data on backend just like the loader
          { path: "new", element: <NewEventPage />, action : manipulateEventAction },
          

          // Commented as per the line no 55 mentiond we can wrap the connect routes in the one path by providing the children property
          // { path: ":eventId/edit", element: <EditEventPage /> },
        ],
      },
      {
        path: 'newsletter',
        element: <NewsletterPage />,
        action: newsletterAction,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
