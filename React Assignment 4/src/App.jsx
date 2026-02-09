import { useState } from 'react';
import { Container } from 'react-bootstrap';
import Login_Page from './screen/Login_Page.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div style={{ backgroundColor: '#f8f9fa', height: '100vh', width: '100%' }}>
      <Container>
        <div className="d-flex justify-content-center">
          <Login_Page />
        </div>

      </Container>
    </div>
      
    </>
  )
}

export default App
