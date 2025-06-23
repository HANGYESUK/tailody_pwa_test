import paw from '@/assets/images/common/paw.png'
import DOG from '@/assets/images/dummy/DOG.png'
import CAT from '@/assets/images/dummy/CAT.png'
import THUMB from '@/assets/images/dummy/THUMB.png'

const EMPTY_PET = {
  title: '등록해주세요.',
  steps: '-',
  heartRate: '-',
  image: paw,
}

const DUMMY_PET = {
  title: '펫이름',
  steps: 2695,
  heartRate: 96,
  image: DOG,
} as const

const TEXT = `강아지는 말을 못하는 동물이기에 행동으로 표현을 하는건 다들 알고 계실텐데요. 강아지가 주인을 계속 쳐다보는 이유는 관심을 끌기 위함이거나 요청사항이 있다는 신호랍니다! 평소에 특별한 보상으로 맛있는 간식을 주었다면…바로 간식을 원하는게 틀림없으니 간식을 주면서 쓰담쓰담 해주시는건 어떨까요?`

export { DOG, THUMB, EMPTY_PET, DUMMY_PET, TEXT, CAT, paw as PAW }
