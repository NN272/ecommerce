import React, {useRef} from 'react'
import Accordion from 'react-bootstrap/Accordion';
import { useDispatch } from 'react-redux';
import { handleStatus } from '../../../store/slices/filterReducer';

const Dropdown = (props) => {
    let ref = useRef(false);
    const dispatch = useDispatch();

    const handleClick = (title) => {
        if(ref.current === false) {
            ref.current = true;
        } else {
            ref.current = false;
        }
        
        dispatch(handleStatus({
            id: props.ekey,
            title: title,
            status: ref.current
        }));
    }

    return (
        <Accordion.Item style={{marginTop: "1rem"}} eventKey={props.ekey}>
            <Accordion.Header>{props.header}</Accordion.Header>
            <Accordion.Body>
                {
                    props.filters.map(item => <div><input onClick={() => handleClick(item.title)} type="checkbox" />
                        &nbsp;&nbsp;{item.title}
                    </div>)
                }
            </Accordion.Body>
        </Accordion.Item>
    )
}

export default Dropdown;