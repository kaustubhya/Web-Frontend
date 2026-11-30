// Higher Order component syntax
import { Component } from "react";

const withCounter = (WrappedComponent) => {
    // wrapped component -> this is naming convention, you can name it anything, but this is a common practice. It is a component that will be wrapped by the HOC (Higher Order Component) and will receive the additional functionality provided by the HOC.
    class NewComponent extends Component {
        constructor(props) {
            super(props);
            this.state = {
                count: 0
            }
            this.timerId = null
        }

        increaseCount = () => {
            this.setState({ count: this.state.count + 1 })
        }
        render() {
            return <WrappedComponent count={this.state.count} increaseCount={this.increaseCount} {...this.props} />
            // we use ...this.props to spread the props of the wrapped component into the new component, allowing it to receive and use those props as if they were passed directly to it.
        }
    }

    return NewComponent;
}

export default withCounter;