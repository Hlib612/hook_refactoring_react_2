import { useEffect, useState } from "react";

export default function Timer(){
    const [isRuning, setIsRuning] = useState(false);
    const [seconds, setSeconds] = useState(0)

    useEffect(() =>{
     const savedSeconds = localStorage.getItem('seconds')
     if(savedSeconds){
  setSeconds(seconds = Number(savedSeconds))
     }
}, [])

const startTimer = () =>{
    if (isRuning) return;
    setIsRuning(true)
     const intervalId = setInterval(() => {
      setSeconds(seconds => seconds + 1)
    }, 1000);
}

const stopTimer = () => {
    setIsRuning(false);
  };

  const resetTimer = () => {
    setSeconds(0)
    localStorage.removeItem("seconds");
  };

  //     clearInterval(this.intervalId)
return(
    <div>
         <h2>Timer: {seconds}</h2>

         <button onClick={startTimer}>Start</button>
         <button onClick={stopTimer}>Stop</button>
         <button onClick={resetTimer}>Reset</button>
       </div>
)

}







// import React, { Component } from "react";

// class Timer extends Component {
//   state = {
//     seconds: 0,
//     isRunning: false,
//   };

//   componentDidMount() {
//     const savedSeconds = localStorage.getItem("seconds");

//     if (savedSeconds) {
//       this.setState({ seconds: Number(savedSeconds) });
//     }

//     console.log("Component mounted");
//   }

//   componentDidUpdate(prevProps, prevState) {
//     if (prevState.seconds !== this.state.seconds) {
//       localStorage.setItem("seconds", this.state.seconds);
//     }

//     if (prevState.isRunning !== this.state.isRunning) {
//       console.log("Timer status changed");
//     }
//   }

//   componentWillUnmount() {
//     clearInterval(this.intervalId);
//     console.log("Component unmounted");
//   }

//   startTimer = () => {
//     if (this.state.isRunning) return;

//     this.setState({ isRunning: true });

//     this.intervalId = setInterval(() => {
//       this.setState(prevState => ({
//         seconds: prevState.seconds + 1,
//       }));
//     }, 1000);
//   };

//   stopTimer = () => {
//     this.setState({ isRunning: false });
//     clearInterval(this.intervalId);
//   };

//   resetTimer = () => {
//     this.setState({ seconds: 0 });
//     localStorage.removeItem("seconds");
//   };

//   render() {
//     return (
//       <div>
//         <h2>Timer: {this.state.seconds}</h2>

//         <button onClick={this.startTimer}>Start</button>
//         <button onClick={this.stopTimer}>Stop</button>
//         <button onClick={this.resetTimer}>Reset</button>
//       </div>
//     );
//   }
// }

// export default Timer;