// The weekly crochet videos, oldest first. Files: public/media/crochet/<slug>.mp4 (720p) and .jpg (cover).
// `words` is Asif's own post text on X, unedited except for the media link. Add a video only after he has posted it.
export interface Episode {
	n: number;
	slug: string;
	title: string;
	date: string; // the day it was posted
	seconds: number;
	words: string;
	post: string; // X post id
}

export const EPISODES: Episode[] = [
	{ n: 1, slug: 'crew', title: 'The crew', date: '2026-10-23', seconds: 21, post: '2113720711047241841', words: "this week i went ahead and built an ai-manager bot to manage other sessions\n\nclaude code session message-passing works well now!" },
	{ n: 2, slug: 'agm', title: 'Palm Springs', date: '2026-11-02', seconds: 42, post: '2117260054030369006', words: "this week's ai video: @sevensevensix's IRL AGM in palm springs" },
	{ n: 3, slug: 'tortoise', title: 'The tortoise and the hare', date: '2026-11-09', seconds: 41, post: '2119867949377011864', words: "explores how AI changes how startups / developers can operate - it's a twist on a classic fable" },
	{ n: 4, slug: 'away', title: 'Away', date: '2026-11-16', seconds: 65, post: '2122446642469319156', words: "how i'm leveraging the decision/manager patterns to deal with 10+ agents" },
	{ n: 5, slug: 'ship-it', title: 'Ship it', date: '2026-11-23', seconds: 35, post: '2125041230988079365', words: "my ai crew is ready to build but now it's just bringing me a bunch of decisions i need to make - trying to figure out how it can be a little bit more autonomous" },
	{ n: 6, slug: '3am', title: '3 AM', date: '2026-11-30', seconds: 21, post: '2127493337326432408', words: 'when the flu fever is high enough that you need to alternate medications it becomes more important to track what you gave\n\nthis was our thanksgiving break (times 3)' },
	{ n: 7, slug: 'night-shift', title: 'Night shift', date: '2026-12-10', seconds: 31, post: '2131155993203810348', words: 'got a mac studio and been trying to figure out how to leverage it (frontier models are better)' },
	{ n: 8, slug: 'go-nuts', title: 'Go nuts', date: '2026-12-14', seconds: 32, post: '2132576634238890096', words: "i had a claude code reset that was expiring\n\nso i told it to \"GO NUTS\"\n\nit went over docs and produced many prototypes\n\nbut...now i'm stuck with the \"review problem\"" },
	{ n: 9, slug: 'the-pile', title: 'The pile', date: '2026-12-22', seconds: 32, post: '2135359370745577784', words: 'episode 9 of the crochet series\n\nthe pattern to deal with the overwhelming amount of ai-gen work is a "prioritized inbox" sorted by urgency and importance' },
	{ n: 10, slug: 'the-coach', title: 'The coach', date: '2026-12-29', seconds: 34, post: '2138010363132313767', words: "my thesis is for every 10 people at a company, you need at least 1 person tinkering to make processes / tech more efficient for the team\n\nremote work can do a lot but sometimes you need to jam face to face\n\nhere's ep10 of the crochet series\n\n@alexisohanian" },
];

export const NEWEST_FIRST = [...EPISODES].reverse();

export const day = (e: Episode) =>
	new Date(`${e.date}T12:00:00Z`).toLocaleDateString('en-us', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
