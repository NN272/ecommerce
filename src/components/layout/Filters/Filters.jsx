import React from 'react'
import Accordion from 'react-bootstrap/Accordion';
import Dropdown from '../../common/Dropdown/Dropdown';
import Sizes from '../../common/Sizes/Sizes';

const Filters = (props) => {
    return (
        <div style={{width: "20%"}}>
            <p className='text-xl bold'>Filters</p>
            <Sizes />
            <Accordion style={{width: "80%"}}>
                {props.filters.filters.map(item => <Dropdown key={item.id} ekey={item.id} header={item.title} filters={item.items}></Dropdown>)}
            </Accordion>
        </div>
    )
}

export default Filters;