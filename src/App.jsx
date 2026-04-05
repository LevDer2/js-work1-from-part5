import { nanoid } from "nanoid";
import React, { Component } from "react";

export default class App extends Component {
  state = {
    contacts: [],
    name: "",
  };

  handleChange = (evt) => {
    this.setState({
      name: evt.target.value,
    });
  };

  handleSubmit = (evt) => {
    evt.preventDefault();
    const newContact = {
      id: nanoid(),
      name: this.state.name
    };
    this.setState((prevState) => {
      contacts: [...prevState.contacts, newContact]
      name: ""
    })
  };
  render() {
    const {contacts, name} = this.state
    return (
      <>
        <h2>Phone Book</h2>
        <form onSubmit={this.handleSubmit}>
          <label>
            Name
            <input
              onChange={this.handleChange}
              type="text"
              name={name}
              title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
              required
            />
          </label>
          <button type="submit">Add Contact</button>
        </form>
        <h2>Contacts</h2>
        <ul>{contacts.map((item) => {
          return <li key={key.id}>{item.name}</li>
        })}</ul>
      </>
    );
  }
}
