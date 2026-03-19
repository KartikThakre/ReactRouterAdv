import {Link , useSubmit} from "react-router-dom";
import classes from './EventItem.module.css';

function EventItem({ event }) {

  //? Submitting data Programmetically (alternative approch for (without relying on a standard HTML form submission.))
  //? The useSubmit hook in React Router is used to programmatically submit forms or trigger actions, such as data fetching or sending data to a server, without relying on a standard HTML form submission. This hook provides more control over form handling and submission processes within React Router's context, making it useful for a variety of scenarios in modern web applications.
  const submit = useSubmit();
  
  function startDeleteHandler() {
    const proceed = window.confirm('Are you Sure ?');

    if(proceed){
      submit(null , {method : 'delete'})
    }
  }

  return (
    <article className={classes.event}>
      <img src={event.image} alt={event.title} />
      <h1>{event.title}</h1>
      <time>{event.date}</time>
      <p>{event.description}</p>
      <menu className={classes.actions}>
        <Link to="edit">Edit</Link>
        <button onClick={startDeleteHandler}>Delete</button>
      </menu>
    </article>
  );
}

export default EventItem;
