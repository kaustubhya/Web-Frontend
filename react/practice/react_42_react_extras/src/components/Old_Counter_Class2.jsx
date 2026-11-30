// used in the 'this' keyword video, video 49
import { Component } from "react";

class Old_Counter_Class extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0
        }
        this.timerId = null
        console.log("Constructor Method Called First");

    }

    render() {
        console.log("Render Method Called After Constructor");
        // props coming here
        const { name } = this.props;
        // alternatively, if not destructured, this.props.name can be used to access the prop value
        console.log(this);
        console.log(this.props);
        return (
            <>
                <h1 id="counter-title">{name}</h1>
                <div className="flex items-center gap-4 mt-6">
                    <button className="bg-blue-400 px-4 py-1" onClick={() => this.setState({ count: this.state.count - 1 })}>Count Decrease</button>
                    <h2>{this.state.count}</h2>
                    <button className="bg-blue-400 px-4 py-1" onClick={function() { this.setState({ count: this.state.count + 1 }) }.bind(this)}>Count Increase</button>
                    {/* used binding here */}
                </div>
            </>

        )
    }
}

export default Old_Counter_Class;