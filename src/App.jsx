import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  
  const users =[
    {
      img:'https://plus.unsplash.com/premium_photo-1669592892297-9635e5c15f36?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      color: 'royalblue',
      intro: '',
      tag:'Satified'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661765873819-2dd94bd32016?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      color:'purple',
      intro: '',
      tag:'Underserved'
    },
    {
      img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      color:'blue',
      intro: '',
      tag:'Underbanked'
    },
    {
      img:'https://images.unsplash.com/photo-1571365689578-618663443bd7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fHdvcmtpbmd8ZW58MHx8MHx8fDA%3D',
      color:'lightseagreen',
      intro: '',
      tag:'Average'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1661638035712-84663277ea00?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDR8fHxlbnwwfHx8fHw%3D',
      color:'pink',
      intro: '',
      tag:'Good'
    }
   
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
      
    </div>
  )
}

export default App
