export function render(reactElement, rootElement) {
    function createDomElement(reactElement) {
        // Handle null, undefined and boolean values
        if (
            reactElement == null ||
            typeof reactElement === "boolean"
        ) {
            return document.createDocumentFragment();
        }

        // Handle functional components
        if (typeof reactElement.type === "function") {
            return createDomElement(reactElement.type(reactElement.props));
            // now we can make a component like <Card /> and it will be rendered as a div with the text "It's my card!!!!" inside it, because we are calling the function and passing the props to it, and then we are calling the createDomElement function recursively to create the DOM element for the component
        }

        // Handle arrays of React elements
        if (Array.isArray(reactElement)) {
            return reactElement.flatMap(child => createDomElement(child));
            // say we have multiple tags, then it shows us in an Array, so if it is an array, we can check it out
        }

        // Handle strings and numbers
        if (
            typeof reactElement === "string" ||
            typeof reactElement === "number") {
            return document.createTextNode(reactElement);
            // if the reactElement is a string, we will create a text node and return it
        }

        const { type, props } = reactElement;
        const DOMElement = document.createElement(type);
        // making an h1 element
        // to populate all fields of elements like className, id, title at once, we will do it as follows

        // Populate DOM element properties
        if (props) {
            Object.entries(props).forEach(([key, value]) => {
                if (key === 'style') {
                    Object.entries(value).forEach(([styleKey, styleValue]) => {
                        DOMElement.style[styleKey] = styleValue;
                    });
                }
                else if (key.startsWith('on')) {
                    DOMElement[key.toLowerCase()] = value;
                }
                else if (key !== "children") {
                    DOMElement[key] = value;
                }
            });
        }


        // now the text "Hello" is a child of the h1 element prop, so we will loop in here
        // Recursively render children
        props?.children?.forEach((child) => {
            console.log(child)
            if (Array.isArray(child)) {
                DOMElement.append(...child.map((el) => createDomElement(el)))
                // DOMElement.textContent = child;
                // this is used for single child text
            }
            // else if (typeof child === "string") {
            //     DOMElement.append(createDomElement(child));
            //     // for tags like <b> and <p>, we will recursively call the createDomElement function to create the DOM element for the child and append it to the parent DOM element

            // } else {
            //     const textNode = document.createTextNode(child);
            //     DOMElement.append(textNode);
            //     // for multiple children of string type, we used a text node here, so we can append it to the DOMElement
            // }
            else {
                DOMElement.append(createDomElement(child));
            }
            // commented code is for the examples explained in the video, but now we have a better way to handle it, so we will use this one instead
        })

        return DOMElement;
    }
    // Implementation for rendering React element
    // Render the React element into the root element
    const domElement = createDomElement(reactElement);
    rootElement.innerHTML = '';
    if (Array.isArray(domElement)) {
        domElement.forEach(child => {
            rootElement.appendChild(child);
        });
    } else {
        rootElement.appendChild(domElement);
    }
}

export default {
    render,
}