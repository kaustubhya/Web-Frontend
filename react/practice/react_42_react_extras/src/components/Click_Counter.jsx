// used in the 'this' keyword video, video 49
import { Component } from "react";
import withCounter from "./withCounter";
class Click_Counter extends Component {
    render() {
        // props coming here
        const { name } = this.props;
        // alternatively, if not destructured, this.props.name can be used to access the prop value

        return (
            <>
                <h1 id="counter-title">{name}</h1>
                <div className="flex items-center gap-4 mt-6">
                    <h2 className="bg-gray-200 px-4 py-1 cursor-pointer" onClick={this.props.increaseCount}>{this.props.count}</h2>
                    {/* This will all go to Home via withCounter.jsx, go there to see what all props are being passed */}
                </div>
            </>

        )
    }
}

export default withCounter(Click_Counter);