import {useFetcher} from "react-router-dom"
import {useEffect} from 'react';
import classes from './NewsletterSignup.module.css';


function NewsletterSignup() {
//? The useFetcher hook in React Router is used to interact with the data loading and mutation APIs without needing to navigate to a new route. It provides a way to perform side-effects like fetching data, submitting forms, and interacting with back-end services in a decoupled and reusable manner within your components.
  const fetcher = useFetcher();
  const {data, state} = fetcher;

  useEffect(() => {
    if(state === 'idle' && data && data.message){
      window.alert(data.message);
    }
  },[data,state])


//? useFetcher allows you to fetch data or submit forms without causing a page navigation
  return (
    <fetcher.Form method="post" action="/newsletter" className={classes.newsletter}>
      <input
        type="email"
        placeholder="Sign up for newsletter..."
        aria-label="Sign up for newsletter"
      />
      <button>Sign up</button>
    </fetcher.Form>
  );
}

export default NewsletterSignup;