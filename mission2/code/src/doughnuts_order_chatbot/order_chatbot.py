import streamlit as st
# import zmq
from datetime import datetime
import time

# # ZeroMQ設定
# context = zmq.Context()
# socket = context.socket(zmq.PUSH)
# socket.connect("tcp://localhost:5555")

st.title("🍩 ドーナツ注文")

# チャット履歴
if "messages" not in st.session_state:
    st.session_state.messages = []

# 待機状態の管理
if "waiting" not in st.session_state:
    st.session_state.waiting = False
if "wait_start_time" not in st.session_state:
    st.session_state.wait_start_time = None

# 履歴表示
for msg in st.session_state.messages:
    with st.chat_message(msg["role"]):
        st.write(msg["content"])

# 待機中の処理
if st.session_state.waiting:
    elapsed = time.time() - st.session_state.wait_start_time
    if elapsed >= 3:
        # 完了メッセージ
        st.session_state.messages.append({
            "role": "assistant",
            "content": "完了しました！おいしいドーナッツ楽しんでください"
        })
        st.session_state.waiting = False
        st.session_state.wait_start_time = None
        st.rerun()
    else:
        # まだ待機中
        time.sleep(0.1)
        st.rerun()

# ユーザー入力
if prompt := st.chat_input("例: チョコレートドーナツ3個ください"):
    # ユーザーメッセージ表示
    st.session_state.messages.append({"role": "user", "content": prompt})
   
    # # State Controllerに送信
    # socket.send_json({
    #     "order": prompt,
    #     "timestamp": datetime.now().isoformat()
    # })
   
    # 注文受付メッセージ
    st.session_state.messages.append({
        "role": "assistant",
        "content": "注文を受け付けました。"
    })
   
    # 待機開始
    st.session_state.waiting = True
    st.session_state.wait_start_time = time.time()
   
    st.rerun()