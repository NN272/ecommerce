import React, {useRef} from 'react'
import Accordion from 'react-bootstrap/Accordion';

const Dropdown = (props) => {
    let ref = useRef(false);

    const handleClick = () => {
        if(ref.current === false) {
            ref.current = true;
        } else {
            ref.current = false;
        }
    }

    return (
        <Accordion.Item style={{marginTop: "1rem"}} eventKey={props.ekey}>
            <Accordion.Header>{props.header}</Accordion.Header>
            <Accordion.Body>
                {props.filters.map(item => <div><input onClick={handleClick} type="checkbox" />&nbsp;&nbsp;{item}</div>)}
            </Accordion.Body>
        </Accordion.Item>
    )
}

export default Dropdown;