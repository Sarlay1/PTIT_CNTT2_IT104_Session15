import React, { Component } from "react";

interface State  {
    inputColor: string;
    color: string;
}

export default class ColorFor extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      inputColor: "",
      color: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ inputColor: e.target.value });
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    this.setState({ color: this.state.inputColor });
  };

  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <label>Color</label>
          <input
            type="text"
            value={this.state.inputColor}
            onChange={this.handleChange}
          />
          <button type="submit">Submit</button>
        </form>
        {this.state.color && (
          <p style={{ color: this.state.color }}>
            {JSON.stringify({ color: this.state.color })}
          </p>
        )}
      </div>
    );
  }
}