import React, {useState} from 'react'
import "./Register.css";
import PopupModal from '../PopupModal/PoppupModal';


function Register() {

    const [formData, setFormData] = useState({
        userName: "",
        contact : "",
        email: "",
        password: ""
    });

    const[errors, setErrors] = useState({});
    const [message, setMessage] = useState("");

    const [modal, setModal] = useState({
        isOpen: false,
        type: 'success',
        title: '',
        message: ''
    });

    const showModal = (type, title, message) => {
        setModal({
            isOpen: true,
            type,
            title,
            message
        });
    };

    const closeModal = () => {
        setModal({
            ...modal,
            isOpen: false
        });
    };

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value
        });
    };

    const validate = () => {
      let tempErrors = {};

      if (!formData.userName){
        tempErrors.userName = "Name is required.";
      } else if (formData.userName.length < 2 || formData.userName.length > 20) {
        tempErrors.userName = "Name must be between 2 and 20 characters.";
      }
      
      if (!formData.contact) {
        tempErrors.contact = "Contact No. is required.";
      } else if (!/^\d{10}$/.test(formData.contact)) {
        tempErrors.contact = "Contact No. must be 10 digits.";
      }
      
      if (!formData.email) {
        tempErrors.email = "Email is required.";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        tempErrors.email = "Email is invalid.";
      } 

      if (!formData.password) {
        tempErrors.password = "Password is required.";
      } else if (formData.password.length < 6) {
        tempErrors.password = "Password must be at least 6 characters.";
      }

      setErrors(tempErrors);

      return Object.keys(tempErrors).length === 0;
    }

    const handleSubmit = async (e) => 
      {
        e.preventDefault();

          if(validate()){
            // Proceed with form submission (e.g., API call)
            try{
                const response = await fetch('https://localhost:7122/register', 
                  {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json', },
                    body: JSON.stringify(formData)
                  })
                if(!response.ok)
                  {
                    throw new Error('Registration failed');
                }

                const data = await response.json();
                if (response.ok) 
                {
                    // Success
                  showModal(
                    'success',
                    'Registration Successful! 🎉',
                    data.message || 'Your account has been created successfully. Welcome aboard!'
                  );

                    // Clear form
                  setFormData({
                      userName: "",
                      contact: "",
                      email: "",
                      password: ""
                  });
                } 
                else {
                  // Error from server
                  let errorMessage = 'Registration failed. Please try again.';

                  // Handle Identity errors
                  if (data.errors && Array.isArray(data.errors)) 
                    {
                      errorMessage = data.errors.map(err => err.description).join('\n');
                    } 
                    else if (data.message) 
                    {
                        errorMessage = data.message;
                    } 
                    else if (data.title) 
                    {
                      errorMessage = data.title;
                    }

                  showModal(
                      'error',
                      'Registration Failed',
                      errorMessage
                  );
              }
            } 
            catch (error) 
            {
                // Network or other errors
                showModal(
                    'error',
                    'Network Error',
                    'Unable to connect to the server. Please check your connection and try again.'
                );
                console.error('Registration error:', error);
           }
         }
         else
          {
            console.log("Invalid Data:", formData);
            alert("Please fix the errors in the form.");
          }
        
      };

  return (

    //left side form
    <div className="container">

    {/* //right side form */}
      <div className="right">
        <title>Registration Form</title>
      <form className="form" onSubmit={handleSubmit}>        
        <h2>Sign Up</h2>

          <input
            type="text"
            name="userName"
            placeholder="UserName"
            value={formData.userName}
            onChange={handleChange}
            required
          />
          {errors.userName && <span className="error">{errors.userName}</span>}

          <input
            type="tel"
            name="contact"
            placeholder="Contact No."
            value={formData.contact}
            onChange={handleChange}
            required
          />
          {errors.contact && <span className="error">{errors.contact}</span>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {errors.password && <span className="error">{errors.password}</span>}

          <p className="forgot">Lost password? Click here!</p>

          <button type="submit" className="btn signup">
            Sign Up
          </button>

          <button type="button" className="btn signin">
            Sign In
          </button>      
        </form>
        </div>
         <PopupModal
                isOpen={modal.isOpen}
                onClose={closeModal}
                type={modal.type}
                title={modal.title}
                message={modal.message}
                autoClose={modal.type === 'success'}
            />
    </div>
  )
}

export default Register



