import { reactive } from "vue";

interface TransitionRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface TransitionState {
  active: boolean;
  image: string;
  cardImageRect: TransitionRect | null;
  cardTitleRect: TransitionRect | null;
  cardDescRect: TransitionRect | null;
  cardCategoryRect: TransitionRect | null;
  title: string;
  description: string;
  category: string;
  direction: "left" | "right" | null;
}

export const transitionState = reactive<TransitionState>({
  active: false,
  image: "",
  cardImageRect: null,
  cardTitleRect: null,
  cardDescRect: null,
  cardCategoryRect: null,
  title: "",
  description: "",
  category: "",
  direction: null,
});
