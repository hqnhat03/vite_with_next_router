import { useModals } from '@/router'

export default function Home() {
  const modals = useModals()

  return (
    <>
      <button onClick={() => modals.open('/modal')}>
        Open ModalƯ
      </button>``
      <button onClick={() => modals.open('/infor')}>
        Open Modal
      </button>
    </>
  )
}