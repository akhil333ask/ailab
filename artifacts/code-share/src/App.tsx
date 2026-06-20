import { useRef, useState, useCallback } from "react";
import { Switch, Route, Router as WouterRouter, Link, useLocation } from "wouter";

const PROGRAMS: Record<string, { title: string; code: string }> = {
  "/": {
    title: "Program 1",
    code: `!pip install gensim
from gensim.downloader import load

print("Loading pre-trained GloVe model (50 dimensions)...")
model = load("glove-wiki-gigaword-50")

def ewr():
    # 1. Word arithmetic: King - Man + Woman = Queen
    result = model.most_similar(positive=['king', 'woman'], negative=['man'], topn=1)
    print("\\nking - man + woman = ?", result[0][0])
    print("similarity:", result[0][1])

    # 2. Word arithmetic: Paris - France + Italy = Rome
    result = model.most_similar(positive=['paris', 'italy'], negative=['france'], topn=1)
    print("\\nparis - france + italy = ?", result[0][0])
    print("similarity:", result[0][1])

    # 3. Find similar words
    result = model.most_similar(positive=['programming'], topn=5)
    print("\\nTop 5 words similar to 'programming':")
    for word, similarity in result:
        print(word, similarity)

ewr()`,
  },
  "/2": {
    title: "Program 2",
    code: `!pip install gensim

import gensim.downloader as api
import numpy as np
from sklearn.manifold import TSNE
import matplotlib.pyplot as plt

print("Loading Word2Vec GoogleNews...")
model = api.load('word2vec-google-news-300')

tech_words = ['computer', 'algorithm', 'neural', 'python', 'java', 'database',
              'server', 'network', 'machine', 'learning']

embeddings = np.array([model[word] for word in tech_words])
words = np.array(tech_words)

tsne = TSNE(n_components=2, random_state=42, perplexity=5)
embed_2d = tsne.fit_transform(embeddings)

plt.figure(figsize=(10, 8))
scatter = plt.scatter(embed_2d[:, 0], embed_2d[:, 1])
for i, word in enumerate(words):
    plt.annotate(word, (embed_2d[i, 0], embed_2d[i, 1]), xytext=(5, 2),
                 textcoords='offset points')
plt.title('t-SNE Visualization: Tech Word Embeddings')
plt.xlabel('t-SNE Dimension 1')
plt.ylabel('t-SNE Dimension 2')
plt.grid(True)
plt.show()

def get_similar_words(input_word, topn=5):
    try:
        similar = model.most_similar(input_word, topn=topn)
        return [(word, round(sim, 3)) for word, sim in similar]
    except:
        return f"'{input_word}' not in vocabulary"

print("\\nSimilar words:")
for word in ['python', 'neural', 'server']:
    print(f"{word}: {get_similar_words(word)}")`,
  },
  "/3": {
    title: "Program 3",
    code: `!pip install gensim

import gensim
from gensim.models import Word2Vec
import numpy as np

medical_corpus = [
    ['patient', 'presents', 'fever', 'cough', 'diagnosed', 'pneumonia'],
    ['doctor', 'prescribes', 'antibiotic', 'therapy', 'recovery'],
    ['surgery', 'performed', 'anesthesia', 'complication', 'risk'],
    ['nurse', 'monitors', 'vital', 'signs', 'blood', 'pressure'],
    ['oncology', 'chemotherapy', 'tumor', 'metastasis', 'remission'],
    ['radiology', 'xray', 'mri', 'scan', 'diagnosis'],
    ['pharmacy', 'dispenses', 'medication', 'dosage', 'side', 'effects'],
    ['emergency', 'trauma', 'resuscitation', 'intubation'],
    ['cardiology', 'ekg', 'arrhythmia', 'stent', 'bypass'],
    ['neurology', 'stroke', 'seizure', 'mri', 'therapy']
] * 50

model = Word2Vec(sentences=medical_corpus, vector_size=50, window=5,
                 min_count=2, sg=1, epochs=20, workers=4)

model.save("medical_word2vec.model")
print("Medical Word2Vec trained!\\n")

print("Similar to 'pneumonia':", model.wv.most_similar('pneumonia', topn=5))
print("Similar to 'surgery':", model.wv.most_similar('surgery', topn=5))

print("\\n'doctor' - 'patient' + 'nurse' = ",
      model.wv.most_similar(positive=['doctor', 'nurse'], negative=['patient'])[0][0])`,
  },
  "/4": {
    title: "Program 4",
    code: `!pip install gensim

import numpy as np
import gensim.downloader as api
from sklearn.linear_model import LogisticRegression

print("Loading Word2Vec model...")
model = api.load('word2vec-google-news-300')

sentences = [
    "i love this product it is amazing",
    "this is the best movie i have ever seen",
    "fantastic experience highly recommended",
    "i hate this it is completely broken",
    "worst service ever very disappointed",
    "terrible quality do not buy this"
]
labels = [1, 1, 1, 0, 0, 0]

def get_sentence_vector(sentence, model):
    words = sentence.split()
    valid_vectors = [model[word] for word in words if word in model]
    if len(valid_vectors) == 0:
        return np.zeros(300)
    return np.mean(valid_vectors, axis=0)

X = np.array([get_sentence_vector(s, model) for s in sentences])
y = np.array(labels)

classifier = LogisticRegression()
classifier.fit(X, y)
print("Classifier trained successfully!\\n")

test_sentences = [
    "highly recommended wonderful experience",
    "it is horrible and bad quality"
]

for test_s in test_sentences:
    vector = get_sentence_vector(test_s, model).reshape(1, -1)
    prediction = classifier.predict(vector)[0]
    sentiment = "Positive" if prediction == 1 else "Negative"
    print(f"Sentence: '{test_s}' -> Predicted Sentiment: {sentiment}")`,
  },
  "/5": {
    title: "Program 5",
    code: `!pip install gensim

import gensim.downloader as api
import random

print("Loading GloVe embeddings (~400MB)...")
model = api.load('glove-wiki-gigaword-100')

def generate_similar_words(seed_word, topn=8):
    try:
        similar = model.most_similar(seed_word, topn=topn)
        return [word for word, _ in similar]
    except KeyError:
        return [seed_word] * topn

def create_paragraph(seed_word, similar_words, length=5):
    templates = [
        "In the {adj1} realm of {noun1}, the {noun2} wandered through {places}, seeking {abstract1}.",
        "The {noun1} discovered a {adj1} {noun2} hidden among {places}, filled with {abstract1}.",
        "Amidst {places}, {noun1} confronted {noun2}, revealing truths of {abstract1}."
    ]

    nouns = [w for w in similar_words[:3] if len(w) > 4]
    if not nouns: nouns = [seed_word]

    adjs = [w for w in similar_words[3:6] if len(w) < 8]
    if not adjs: adjs = [seed_word]

    abstracts = similar_words[6:]
    if not abstracts: abstracts = [seed_word]

    places = nouns[1:] + [seed_word]

    template = random.choice(templates)
    paragraph = template.format(
        adj1=random.choice(adjs + [seed_word]),
        noun1=random.choice(nouns + [seed_word]),
        noun2=random.choice(nouns + [seed_word]),
        places=", ".join(places[:2]),
        abstract1=random.choice(abstracts + [seed_word])
    )

    return paragraph.capitalize()

seed = "adventure"
similar = generate_similar_words(seed)

print(f"\\nSeed: {seed}")
print(f"Similar words: {', '.join(similar)}")
print(f"\\nGenerated Paragraph:\\n{create_paragraph(seed, similar)}")`,
  },
  "/6": {
    title: "Program 6",
    code: `!pip install transformers

from transformers import pipeline

print("Loading Hugging Face sentiment pipeline...")
sentiment_pipeline = pipeline("sentiment-analysis")

reviews = [
    "The product exceeded my expectations with fast delivery and excellent quality!",
    "Service was poor, late delivery and damaged packaging. Very disappointed.",
    "Average experience - works fine but nothing special about it.",
    "Outstanding customer support resolved my issue within hours!",
    "Overpriced for what it offers, expected much better performance."
]

print("\\nSentiment Analysis Results:")
for i, review in enumerate(reviews, 1):
    result = sentiment_pipeline(review)[0]
    label = result['label']
    score = f"{result['score']:.4f}"
    print(f"{i}. '{review[:50]}...' -> {label} (Confidence: {score})")`,
  },
};

const NAV_ITEMS = [
  { label: "Program 1", path: "/" },
  { label: "Program 2", path: "/2" },
  { label: "Program 3", path: "/3" },
  { label: "Program 4", path: "/4" },
  { label: "Program 5", path: "/5" },
  { label: "Program 6", path: "/6" },
];

function NavBar() {
  const [location] = useLocation();

  return (
    <nav
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#252526",
        borderTop: "1px solid #3e3e3e",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "6px",
        padding: "10px 16px",
        zIndex: 10000,
      }}
    >
      {NAV_ITEMS.map(({ label, path }) => {
        const isActive = location === path;
        return (
          <Link key={path} href={path}>
            <span
              style={{
                display: "inline-block",
                padding: "5px 14px",
                borderRadius: "4px",
                border: `1px solid ${isActive ? "#569cd6" : "#3e3e3e"}`,
                backgroundColor: isActive ? "#1e3a5f" : "#2d2d2d",
                color: isActive ? "#9cd6ff" : "#7a7a7a",
                fontFamily: "'Fira Code', 'Cascadia Code', Consolas, Menlo, monospace",
                fontSize: "12px",
                cursor: "pointer",
                userSelect: "none",
                transition: "border-color 0.15s, background-color 0.15s, color 0.15s",
              }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

function CodePage({ path }: { path: string }) {
  const program = PROGRAMS[path] ?? PROGRAMS["/"];
  const preRef = useRef<HTMLPreElement>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = useCallback(async () => {
    const text = preRef.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }

    if (fadeTimer.current !== null) {
      clearTimeout(fadeTimer.current);
      fadeTimer.current = null;
    }

    setToastVisible(true);

    fadeTimer.current = setTimeout(() => {
      setToastVisible(false);
      fadeTimer.current = null;
    }, 1500);
  }, []);

  return (
    <div
      onClick={handleClick}
      style={{
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#1e1e1e",
        cursor: "pointer",
      }}
    >
      <pre
        ref={preRef}
        style={{
          minHeight: "100vh",
          padding: "24px",
          paddingBottom: "72px",
          color: "#d4d4d4",
          fontFamily: "'Fira Code', 'Cascadia Code', Consolas, Menlo, monospace",
          fontSize: "14px",
          lineHeight: "1.6",
          whiteSpace: "pre",
          wordWrap: "normal",
          overflowX: "auto",
          userSelect: "text",
        }}
      >
        {program.code}
      </pre>

      <div
        style={{
          position: "fixed",
          bottom: "60px",
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "#3a3a3a",
          color: "#d4d4d4",
          fontFamily: "'Fira Code', 'Cascadia Code', Consolas, Menlo, monospace",
          fontSize: "13px",
          padding: "8px 20px",
          borderRadius: "6px",
          border: "1px solid #555",
          pointerEvents: "none",
          opacity: toastVisible ? 1 : 0,
          transition: "opacity 0.15s ease",
          whiteSpace: "nowrap",
          zIndex: 9999,
        }}
      >
        Copied!
      </div>
    </div>
  );
}

function App() {
  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; height: 100%; }
        body { background-color: #1e1e1e; }
        a { text-decoration: none; }
      `}</style>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <Switch>
          {Object.keys(PROGRAMS).map((path) => (
            <Route key={path} path={path}>
              <CodePage path={path} />
            </Route>
          ))}
        </Switch>
        <NavBar />
      </WouterRouter>
    </>
  );
}

export default App;
