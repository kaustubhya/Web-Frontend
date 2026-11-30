import App2 from './App2'
import { render } from './React-DOM-Render'

const React = {
    createElement(type, props, ...children) {
        const reactElement = {
            type,
            props: {
                ...props,
            }
        }
        if (children.length > 0) {
            reactElement.props.children = children;
            // using if statement to check if there are any children, if there are, we will add them to the props object of the reactElement object
        }

        return reactElement;
    }
}

let states = [];
let stateIndex = 0;
const useState = (initialState) => {
    // Initialize state only if it does not exist
    if (!(stateIndex in states)) {
        states[stateIndex] = initialState;
    }

    // Preserve the index using closure
    const localIndex = stateIndex;

    const setState = (newState) => {
        // Support both direct and functional updates
        states[localIndex] =
            typeof newState === 'function'
                ? newState(states[localIndex])
                : newState;

        // Reset index before re-rendering
        stateIndex = 0;

        // Re-render the application
        render(<App2 />, document.getElementById('root'));
    }

    stateIndex++;

    return [states[localIndex], setState];
}

export { useState };

export default React;
