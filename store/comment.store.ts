import { CommentState } from '@/types/types';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, devtools, persist } from "zustand/middleware";

const useCommentStore = create<CommentState>()(
    devtools(
        persist<CommentState>(
            (set, get) => ({
                comments: [],
                timeStamp: "0:00:00:00",
                addComment: (comment: CommentState['comments'][number]) =>
                    set((state: CommentState) => ({
                        comments: [comment, ...state.comments],
                    })),
                removeComment: (commentID: string) =>
                    set((state: CommentState) => ({
                        comments: state.comments.filter(
                            (comment: CommentState['comments'][number]) => comment.commentID !== commentID
                        ),
                    })),
                setTimeStamp: (timeStamp: string) => set({ timeStamp }),
            }),
            {
                name: "comment-storage",
                storage: createJSONStorage(() => AsyncStorage),
            }
        ),
        { name: "CommentStore" }
    )
)

export default useCommentStore;

