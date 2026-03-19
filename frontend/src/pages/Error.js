import MainNavigation from "../components/MainNavigation";
import PageContent from "../components/PageContent";
import { useRouteError } from "react-router-dom";


function ErrorPage() {
  //? Handling the response & status error handling by using useRouteError(); hooks for more info prefre the Events.js page
  const error = useRouteError();

  let title = "An error occured!!";
  let message = "Something went wrong!!!";


  if (error.status === 500) {
    message = error.data.message;
  }

  if (error.status === 404) {
    title = "An error Occured";
    message = "Page Not Found";
  }

  return (
    <>
      <MainNavigation />
      <PageContent title={title}>
        <p>{message}</p>
      </PageContent>
    </>
  );
}

export default ErrorPage;
