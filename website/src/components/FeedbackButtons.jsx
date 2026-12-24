import React, { useState } from 'react';

// posthog-docusaurus initialises window.posthog in production builds only, so
// it is undefined under `yarn start`. Importing posthog-js here would give a
// second instance that is never initialised and drops every event.
function captureFeedback(feedback) {
    window.posthog?.capture('page_feedback', {
        page: window.location.pathname,
        feedback,
    });
}

function FeedbackButtons() {
    const [liked, setLiked] = useState(false);
    const [disliked, setDisliked] = useState(false);

    const handleLikeClick = () => {
        setLiked(true);
        captureFeedback('like');
    };

    const handleDislikeClick = () => {
        setDisliked(true);
        captureFeedback('dislike');
    };

    return (
        <div className="feedback-container">
            <h6>Was this page helpful?</h6>
            <div className='feedback-buttons'>
                <button onClick={handleLikeClick} disabled={liked}>
                    {liked ? '✔️' : '👍'}
                </button>
                <button onClick={handleDislikeClick} disabled={disliked}>
                    {disliked ? '✔️' : '👎'}
                </button>
            </div>
        </div>
    );
}

export default FeedbackButtons;
