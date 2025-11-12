"use client";
import React from "react";

export default function CommentSection({
  commentText,
  setCommentText,
  sending,
  resultId,
  handleSendComment,
  lastSentAt,
}: any) {
  return (
    <div className="section">
      <div className="section-header crt-text-glow">
        테스트를 통한 경험이 어떠셨나요?
      </div>
      <div className="report-section">
        <textarea
          className="report-textarea"
          placeholder="이번 경험에 대한 소감을 작성해주세요..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <div className="report-footer">
          {lastSentAt && (
            <div className="transmission-status">
              Last: {lastSentAt.toLocaleTimeString()}
            </div>
          )}
        </div>
        <button
          className="action-btn send-btn"
          onClick={handleSendComment}
          disabled={sending || !commentText.trim() || !resultId}
        >
          리뷰 보내기
        </button>
      </div>
    </div>
  );
}
