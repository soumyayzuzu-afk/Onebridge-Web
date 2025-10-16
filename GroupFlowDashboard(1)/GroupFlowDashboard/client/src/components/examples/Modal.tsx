import { useState } from 'react'
import Modal from '../Modal'
import { Button } from '@/components/ui/button'

export default function ModalExample() {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)}
        type="success"
      >
        <p className="text-center">Your operation completed successfully!</p>
      </Modal>
    </div>
  )
}
