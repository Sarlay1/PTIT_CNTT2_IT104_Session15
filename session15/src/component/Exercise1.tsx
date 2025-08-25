import React, { Component } from "react";

interface State {
  email: string;
  submitted: string | null;
}

export default class EmailForm extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      email: "",
      submitted: null,
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    this.setState({ submitted: this.state.email });
  };

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            value={this.state.email}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
        {this.state.submitted && (
          <p>{JSON.stringify({ email: this.state.submitted })}</p>
        )}
      </div>
    );
  }
}
