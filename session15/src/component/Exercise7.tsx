import React, { Component } from "react";

interface ClockState {
  time: Date;
}

class Clock extends Component<{}, ClockState> {
  private timerID?: ReturnType<typeof setInterval>;

  constructor(props: {}) {
    super(props);
    this.state = { time: new Date() };
  }

  componentDidMount() {
    this.timerID = setInterval(() => this.tick(), 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  tick() {
    this.setState({ time: new Date() });
  }

  render() {
    const { time } = this.state;
    return (
      <div style={{ textAlign: "right", fontSize: "20px" }}>
        Thời gian hiện tại:{" "}
        {time.getHours()} : {time.getMinutes()} : {time.getSeconds()}
      </div>
    );
  }
}

export default Clock;
