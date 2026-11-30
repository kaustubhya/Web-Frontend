// used in the 'this' keyword video, video 49
import { Component } from "react";
import withCounter from "./withCounter";

class Hover_Counter extends Component {

    render() {
        return (
            <>
                <h1 id="counter-title">{name}</h1>
                <div className="flex items-center gap-4 mt-6">
                    <h2 className="bg-gray-200 px-4 py-1 cursor-pointer" onMouseEnter={this.props.increaseCount}>{this.props.count}</h2>
                    {/* This will all go to Home via withCounter.jsx, go there to see what all props are being passed */}
                </div>
            </>

        )
    }
}

export default withCounter(Hover_Counter);