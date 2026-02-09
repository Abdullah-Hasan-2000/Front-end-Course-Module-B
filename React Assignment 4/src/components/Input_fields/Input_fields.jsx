import React from 'react'
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import styles from './Input_fields.module.css';

const Input_fields = ({value, placeholderValue}) => {
  return (
    <div className={styles.inputContainer}>
        <input type={value} placeholder={placeholderValue} />
    </div>
  )
}

export default Input_fields