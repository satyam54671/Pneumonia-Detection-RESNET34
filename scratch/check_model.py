from fastai.vision.all import *
try:
    learn = load_learner('export.pkl')
    print(learn.dls.vocab)
except Exception as e:
    print(e)
